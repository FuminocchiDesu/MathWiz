$(document).ready(function() {
  // Function to fetch user information using AJAX
  function fetchUserInfo() {
    $.ajax({
      type: "GET",
      url: "getUserInfo.php",
      success: function(response) {
        // Split the response into an array using the pipe delimiter '|'
        var userInfo = response.split('|');
        // Assign user details to respective input fields
        $('#usernameInput').val(userInfo[0]);
        $('#nameInput').val(userInfo[1]);
        $('#emailInput').val(userInfo[2]);
        $('#passwordInput').val(userInfo[3]);
        // Assign game statistics to respective spans
        $('#level1Score').text(userInfo[4]);
        $('#level2Score').text(userInfo[5]);
        $('#level3Score').text(userInfo[6]);
        $('#level4Score').text(userInfo[7]);
        $('#level5Score').text(userInfo[8]);
        $('#highestLevelAchieved').text(userInfo[9]);
        console.log(userInfo);
      },
      error: function(xhr, status, error) {
        console.log("Error fetching user information:", error);
        alert("Error fetching user information. Please try again later.");
      }
    });
  }
  
  function fetchUserInfo1() {
    $.ajax({
      type: "GET",
      url: "getUserInfo1.php",
      success: function(response) {
        // Split the response into an array using the pipe delimiter '|'
        var userInfo1 = response.split('|');
        // Assign user details to respective input fields
        $('#usernameEditInput').val(userInfo1[0]); // Update input ID to match your HTML
        $('#nameEditInput').val(userInfo1[1]); // Update input ID to match your HTML
        $('#emailEditInput').val(userInfo1[2]); // Update input ID to match your HTML
        $('#passwordEditInput').val(userInfo1[3]); // Update input ID to match your HTML
        console.log(userInfo1);
      },
      error: function(xhr, status, error) {
        console.log("Error fetching user information:", error);
        alert("Error fetching user information. Please try again later.");
      }
    });
  }

  function fetchUserInfo2() {
    $.ajax({
      type: "GET",
      url: "getUserInfo2.php",
      success: function(response) {
        var userInfo = response.split('|');
        // Update the additional section with game statistics
        $('#level1ScoreAdditional').text(userInfo[0]);
        $('#level2ScoreAdditional').text(userInfo[1]);
        $('#level3ScoreAdditional').text(userInfo[2]);
        $('#level4ScoreAdditional').text(userInfo[3]);
        $('#level5ScoreAdditional').text(userInfo[4]);
        $('#highestLevelAchievedAdditional').text(userInfo[5]);
        console.log(userInfo);
      },
      error: function(xhr, status, error) {
        console.log("Error fetching user information:", error);
        alert("Error fetching user information. Please try again later.");
      }
    });
  }
fetchUserInfo2();  

  // Call fetchUserInfo1 function when the modal is opened
  function openEditModal() {
    var modal = document.getElementById("editModal");
    modal.style.display = "block";
    // Fetch user info using AJAX
    fetchUserInfo1();

  }

  // Event handler for opening edit modal
  $('#e').click(function(event) {
    event.preventDefault(); // Prevent default button behavior
    openEditModal();
    closeModal();
    addBlurBackground();
  });

  // Function to close the edit modal
  function closeEditModal() {
    var modal = document.getElementById("editModal");
    modal.style.display = "none";
    removeBlurBackground();

  }

  // Event handler for closing edit modal
  $('.close').click(function(event) {
    event.preventDefault(); // Prevent default button behavior
    closeEditModal();
  });

  // Function to save changes in edit modal
  function saveChanges(event) {
      event.preventDefault(); // Prevent default behavior of the button
      var newName = $('#nameEditInput').val(); // Get the new name value
      var newEmail = $('#emailEditInput').val(); // Get the new email value
      var newPassword = $('#passwordEditInput').val(); // Get the new password value
    
      // AJAX POST request to send the edited details to the PHP script
      $.ajax({
        type: "POST",
        url: "edit.php", // Update the URL to point to your PHP script
        data: { name: newName, email: newEmail, password: newPassword },
        success: function(response) {
          console.log("User information updated successfully!");
          closeEditModal(); // Close the edit modal after saving changes
        },
        error: function(xhr, status, error) {
          console.log("Error updating user information:", error);
          alert("Error updating user information. Please try again later.");
        }
      });
      openModal();
    }

  // Event handler for saving changes in edit modal
  $('#saveChangesBtn').click(function(event) {

    saveChanges(event);
    
  });
  // Call fetchUserInfo function when the modal is opened
  function openModal() {
    var modal = document.getElementById("myModal");
    modal.style.display = "block";
    // Add blur effect to elements outside the modal
    addBlurBackground();
    // Fetch user info using AJAX
    fetchUserInfo();
  }

  // Event handler for opening modal
  $('#prof').click(function(event) {
    event.preventDefault(); // Prevent default button behavior
    openModal();
  });

  
});

function closeModal() {
  var modal = document.getElementById("myModal");
  modal.style.display = "none";
  removeBlurBackground();
}

function logout(event) {
  event.preventDefault(); // Prevent default behavior of the button
  window.location.href = 'index.html'; // Redirect to index.html
}

function addBlurBackground() {
  $('.bg, .logo, .menu-options, #prof').addClass('blur-background');
  $('.additional-section').css({
    display: "none",
  });
  console.log("Background blurred"); // Print message to console when blur is added
}

function removeBlurBackground() {
  $('.bg, .logo, .menu-options, #prof').removeClass('blur-background');
  $('.additional-section').css({
    display: "block",
  });
  console.log("Background unblurred"); // Print message to console when blur is removed
}



// Function to open the How to Play modal
function openHowToPlayModal() {
  var modal = document.getElementById("howToPlayModal");
  modal.style.display = "block";
  addBlurBackground()
}

// Function to close the How to Play modal
function closeHowToPlayModal() {
  var modal = document.getElementById("howToPlayModal");
  modal.style.display = "none";
  removeBlurBackground()
}

// Function to open the About modal
function openAboutModal() {
  var modal = document.getElementById("aboutModal");
  modal.style.display = "block";
  addBlurBackground()
}

// Function to close the About modal
function closeAboutModal() {
  var modal = document.getElementById("aboutModal");
  modal.style.display = "none";
  removeBlurBackground()
}

function togglePasswordVisibility(element) {
  var passwordInput = element.previousElementSibling;
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    element.innerHTML = '<i class="bi bi-eye-slash"></i>';
  } else {
    passwordInput.type = "password";
    element.innerHTML = '<i class="bi bi-eye"></i>';
  }
}