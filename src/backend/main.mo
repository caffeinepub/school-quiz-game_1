import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  // Data Types
  public type Subject = { #math; #science; #history; #english; #generalKnowledge };

  public type Question = {
    id : Nat;
    subject : Subject;
    questionText : Text;
    options : [Text];
    correctAnswer : Nat;
  };

  public type Player = {
    id : Principal;
    name : Text;
    score : Nat;
  };

  public type GameSession = {
    players : [Player];
    subject : Subject;
    currentQuestionIndex : Nat;
    questions : [Question];
  };

  // Question Bank
  let questionBank = Map.empty<Nat, Question>();
  let gameSessions = Map.empty<Principal, GameSession>();

  var nextQuestionId = 1;

  // Comparison functions
  module Player {
    public func compare(player1 : Player, player2 : Player) : Order.Order {
      Nat.compare(player2.score, player1.score);
    };
  };

  // Add question (admin only)
  public shared ({ caller }) func addQuestionInternal(subject : Subject, questionText : Text, options : [Text], correctAnswer : Nat) : async () {
    if (options.size() != 4) { Runtime.trap("There must be exactly 4 options!") };
    if (correctAnswer >= 4) { Runtime.trap("Correct answer must be 0 to 3") };

    let question : Question = {
      id = nextQuestionId;
      subject;
      questionText;
      options;
      correctAnswer;
    };

    questionBank.add(nextQuestionId, question);
    nextQuestionId += 1;
  };

  // Get questions by subject
  public query ({ caller }) func getQuestionsBySubject(subject : Subject) : async [Question] {
    let filteredQuestions = questionBank.values().filter(
      func(q) {
        q.subject == subject;
      }
    );
    filteredQuestions.toArray();
  };

  // Start new game session
  public shared ({ caller }) func startGame(playerNames : [Text], subject : Subject) : async () {
    if (playerNames.size() < 2 or playerNames.size() > 4) {
      Runtime.trap("Must have 2-4 players");
    };

    let players = playerNames.map(
      func(name) {
        { id = caller; name; score = 0 };
      }
    );

    let questionsIter = questionBank.values().filter(
      func(q) {
        q.subject == subject;
      }
    );

    let questions = questionsIter.toArray();

    if (questions.size() == 0) {
      Runtime.trap("No questions available for this subject");
    };

    let gameSession : GameSession = {
      players;
      subject;
      currentQuestionIndex = 0;
      questions;
    };

    gameSessions.add(caller, gameSession);
  };

  // Submit answer
  public shared ({ caller }) func submitAnswer(answer : Nat) : async Bool {
    let gameSession = switch (gameSessions.get(caller)) {
      case (null) { Runtime.trap("Game session not found") };
      case (?session) { session };
    };

    if (gameSession.currentQuestionIndex >= gameSession.questions.size()) {
      Runtime.trap("No questions left in this game session");
    };

    let currentQuestion = gameSession.questions[gameSession.currentQuestionIndex];
    let isCorrect = answer == currentQuestion.correctAnswer;

    var updatedPlayers = gameSession.players;
    if (isCorrect) {
      updatedPlayers := gameSession.players.map(
        func(player) {
          if (player.id == caller) {
            {
              id = player.id;
              name = player.name;
              score = player.score + 1;
            };
          } else {
            player;
          };
        }
      );
    };

    let updatedGameSession : GameSession = {
      players = updatedPlayers;
      subject = gameSession.subject;
      currentQuestionIndex = gameSession.currentQuestionIndex + 1;
      questions = gameSession.questions;
    };

    gameSessions.add(caller, updatedGameSession);
    isCorrect;
  };

  // Get leaderboard
  public query ({ caller }) func getLeaderboard() : async [Player] {
    let gameSession = switch (gameSessions.get(caller)) {
      case (null) { Runtime.trap("Game session not found") };
      case (?session) { session };
    };

    gameSession.players.sort();
  };
};
