document.addEventListener("DOMContentLoaded", function () {

  const searchButton = document.getElementById("search-btn");
  const usernameInput = document.getElementById("user-input");

  const statsContainer = document.querySelector(".stats-container");

  const easyProgressCircle = document.querySelector(".easy-progress");
  const mediumProgressCircle = document.querySelector(".medium-progress");
  const hardProgressCircle = document.querySelector(".hard-progress");

  const easyLabel = document.getElementById("easy-label");
  const mediumLabel = document.getElementById("medium-label");
  const hardLabel = document.getElementById("hard-label");

  const cardStatsContainer = document.querySelector(".stats-card");


  /* ==========================
      USERNAME VALIDATION
  ========================== */

  function validateUsername(username) {

    if (username.trim() === "") {
      alert("Username cannot be empty");
      return false;
    }

    const regex = /^[a-zA-Z0-9_]{3,15}$/;

    if (!regex.test(username)) {
      alert("Invalid username format");
      return false;
    }

    return true;
  }


  /* ==========================
        FETCH USER DATA
  ========================== */

  async function fetchUserDetails(username) {

    const url = `https://leetcode-stats-api.herokuapp.com/${username}`;

    try {

      searchButton.textContent = "Searching...";
      searchButton.disabled = true;

      const response = await fetch(url);
      const data = await response.json();

      console.log("API Data:", data);

      if (data.status !== "success") {
        statsContainer.innerHTML = `<p>No data found</p>`;
        return;
      }

      displayUserData(data);

    } catch (error) {

      console.error(error);
      statsContainer.innerHTML = `<p>Something went wrong</p>`;

    } finally {

      searchButton.textContent = "Search";
      searchButton.disabled = false;
    }
  }


  /* ==========================
      CIRCLE PROGRESS
  ========================== */

  function setProgress(circle, percent) {

    const degree = percent * 3.6;

    circle.style.background = `
      conic-gradient(
        pink ${degree}deg,
        #eee ${degree}deg
      )
    `;
  }


  /* ==========================
        DISPLAY DATA
  ========================== */

  function displayUserData(data) {

    const easy = data.easySolved;
    const medium = data.mediumSolved;
    const hard = data.hardSolved;
    const total = data.totalSolved;

    const rank = data.ranking;
    const acceptance = data.acceptanceRate;

    const totalEasy = data.totalEasy;
    const totalMedium = data.totalMedium;
    const totalHard = data.totalHard;


    // Show numbers
    easyLabel.textContent = easy;
    mediumLabel.textContent = medium;
    hardLabel.textContent = hard;


    // Calculate percentage
    const easyPercent = (easy / totalEasy) * 100;
    const mediumPercent = (medium / totalMedium) * 100;
    const hardPercent = (hard / totalHard) * 100;


    // Fill circles
    setProgress(easyProgressCircle, easyPercent);
    setProgress(mediumProgressCircle, mediumPercent);
    setProgress(hardProgressCircle, hardPercent);


    // Stats Cards
    cardStatsContainer.innerHTML = `
      <div class="stat">
        <h3>Total Solved</h3>
        <p>${total}</p>
      </div>

      <div class="stat">
        <h3>Ranking</h3>
        <p>${rank}</p>
      </div>

      <div class="stat">
        <h3>Acceptance</h3>
        <p>${acceptance}%</p>
      </div>

      <div class="stat">
        <h3>Hard Solved</h3>
        <p>${hard}</p>
      </div>
    `;
  }


  /* ==========================
      BUTTON CLICK EVENT
  ========================== */

  searchButton.addEventListener("click", function () {

    const username = usernameInput.value.trim();

    console.log("Username:", username);

    if (validateUsername(username)) {
      fetchUserDetails(username);
    }

  });

});
