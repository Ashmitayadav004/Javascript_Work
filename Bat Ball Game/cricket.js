let scorestr = localStorage.getItem("Score");
      let score;
      if (scorestr !== null) {
        score = JSON.parse(scorestr);
      } else {
        score = {
          win: 0,
          lost: 0,
          tie: 0,
        };
      }

      score.display = function () {
        return `  win : ${score.win} , lose : ${score.lost} , tie : ${score.tie}`;
      };

      function generateComputerChoice() {
        let randomNumber = Math.random() * 3;
        if (randomNumber <= 1) {
          return "Bat";
        } else if (randomNumber <= 2) {
          return "Ball";
        } else {
          return "Stump";
        }
      }

      function getResult(userMove, computerMove) {
        if (userMove === "Bat") {
          if (computerMove === "Ball") {
            score.win++;
            return "User won 🎉";
          } else if (computerMove === "Bat") {
            score.tie++;
            return "It's a Tie 🤝";
          } else {
            score.lost++;
            return "Computer won 🤖";
          }
        } else if (userMove === "Ball") {
          if (computerMove === "Bat") {
            score.lost++;
            return "Computer won 🤖";
          } else if (computerMove === "Ball") {
            score.tie++;
            return "It's a Tie 🤝";
          } else {
            score.win++;
            return "User won 🎉";
          }
        } else if (userMove === "Stump") {
          if (computerMove === "Bat") {
            score.win++;
            return "User won 🎉";
          } else if (computerMove === "Stump") {
            score.tie++;
            return "It's a Tie 🤝";
          } else {
            score.lost++;
            return "Computer won 🤖";
          }
        }
      }

      function showResult(userMove, computerMove, resultMsg) {
        // console.log(score);
        localStorage.setItem("Score", JSON.stringify(score));
        document.querySelector(
          "#user-move"
        ).innerText = `You chose ${userMove}`;
        document.querySelector(
          "#computer-move"
        ).innerText = `Computer chose ${computerMove}`;
        document.querySelector("#result").innerText = resultMsg;
        document.querySelector("#score").innerText = score.display();

        // alert(
        //   `You chose ${userMove}, Computer chose ${computerMove}

        //   → ${resultMsg}
        //     ${score.display()}`
        // );
      }

      function resetGame() {
        localStorage.clear();
        score = { win: 0, lost: 0, tie: 0 };

        // reattach the display method
        score.display = function () {
          return `Win: ${this.win}, Lose: ${this.lost}, Tie: ${this.tie}`;
        };

        document.querySelector("#user-move").innerText = "";
        document.querySelector("#computer-move").innerText = "";
        document.querySelector("#result").innerText = "Game reset ✅";
        document.querySelector("#score").innerText = score.display();
      }