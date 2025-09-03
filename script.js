$(document).ready(function() {
  var maxLives = 3; // Initial lives count
  var lives = maxLives; // Current lives count
  var correctAnswers = 0; // Counter for correct answers
  var score = 0; // Initial score
  var highestLevelCompleted = 0; // Initial highest level completed
  var levelId = currentLevel;
  
console.log(levelId);
  function updateLives() {
      $('#lives-count').empty(); // Clear existing hearts
      for (var i = 0; i < lives; i++) {
          $('#lives-count').append('<i class="bi bi-heart-fill" style="color: red;"></i> &nbsp;'); // Add hearts based on remaining lives
      }
  }

  // Function to update XML data for the current user
  function updateXMLData(username, newScore, newHighestLevel) {
    console.log("Updating XML data...");
    // Fetch the XML data
    $.ajax({
        type: "GET",
        url: "users.xml", // Path to your XML file
        dataType: "xml",
        success: function(xml) {
            console.log("XML fetch success:", xml);
            // Find the user element with the matching username
            var user = $(xml).find('user[username="' + username + '"]');
            if (user.length > 0) {
                console.log("User found in XML:", user);
                var currentScore = parseInt(user.find('level[id="' + levelId + '"]').find('score').text());
                if (newScore > currentScore) {
                    user.find('level[id="' + levelId + '"]').find('score').text(newScore);
                    // Update the highest level completed only if it's greater than the current highest level
                    var updatedXML = new XMLSerializer().serializeToString(xml);
              console.log("Updated XML:", updatedXML);
              saveUpdatedXML(updatedXML);
                }
                else if (newHighestLevel > parseInt(user.find('highestLevel').text())) {
                  user.find('highestLevel').text(newHighestLevel);
                  var updatedXML = new XMLSerializer().serializeToString(xml);
              console.log("Updated XML:", updatedXML);
              saveUpdatedXML(updatedXML);
              }
              
            } else {
                console.log("User not found in XML.");
            }
        },
        error: function(xhr, status, error) {
            console.error("Error fetching XML data:", error);
        }
    });
}


  // Function to save the updated XML data to the server
  function saveUpdatedXML(updatedXML) {
      console.log("Saving updated XML data...");
      $.ajax({
        type: "POST",
        url: "update_xml.php", // Path to your PHP script
        data: {
            score: score,
            highestLevel: highestLevelCompleted,
            xmlData: updatedXML
        },
        dataType: "text", // Expect text response
        success: function(response) {
            console.log("XML data saved successfully:", response);
        },
        error: function(xhr, status, error) {
            console.error("Error saving XML data:", error);
        }
      });  }
      function handleGameOver() {
        var gameOverModal = document.getElementById("gameOverModal");
        gameOverModal.style.display = "block";
      
        // Hide the back button when the game is over
      
        // Update modal text for game over
        // Blur everything except the modal
      $('.container').addClass('blur-background');
      $('.bg').addClass('blur-background');
      $('.answerChoices').addClass('blur-background');
      $('.mathQuestion').addClass('blur-background');
    
      }
      
      // Add event listener for retry button in game over modal
      $('#retryGameOver').on('click', function() {
        // Reset the game or perform other actions as needed
        location.reload(); // Reload the page for simplicity
        removeBlur();
      });
  // Function to handle incorrect answers
  function handleIncorrectAnswer() {
      lives--; // Decrease lives count
      updateLives(); // Update displayed lives count
      // Continue with other logic for incorrect answers
      var disintegratingHeart = $('<i class="bi bi-heart-fill disintegrate-heart" style="color: red;"></i>');
    
    // Append the disintegrating heart icon to the container
    $('#lives-count').append(disintegratingHeart);
  
    // Remove the animation class after the animation completes
    disintegratingHeart.on('animationend', function() {
      $(this).remove(); // Remove the disintegrating heart after animation
    });
  
    // Check if all lives are lost
    if (lives === 0) {
      fail = 0;
      
      updateXMLData(sessionUsername, fail, levelId);
      handleGameOver(); // Call handleGameOver function
      
      return; // Exit function early
      
    }
  }

  // Call updateLives initially to display hearts based on initial lives count
  updateLives();

  // Drag and drop functionality
  $('.answerChoice').draggable({
      containment: '#content',
      stack: '#content div',
      cursor: 'move',
      revert: true
  });

  $('.answerBox').droppable({
      accept: '.answerChoice',
      drop: function(event, ui) {
          var droppedAnswer = ui.draggable.text().trim(); // Get text of dropped element
          var correctAnswer = $(this).data('answer').toString(); // Get data-answer attribute value

          if (droppedAnswer === correctAnswer) {
              $(this).css({
                  backgroundColor: "forestgreen",
              });
              $(this).text(droppedAnswer); // Set text of answer box to the dropped answer
              ui.draggable.draggable('disable'); // Disable dragging of dropped element
              ui.draggable.hide(); // Hide dropped element
              correctAnswers++; // Increment correct answers count

              // Check if all answers are correct
              if (correctAnswers === $('.answerBox').length) {
                  highestLevelCompleted = currentLevel;
                  score = lives * 100 * currentLevel;
                  $('#modalScore').text(score);

                  updateXMLData(sessionUsername, score, highestLevelCompleted);
                  open1Modal(); // Open the modal when all answers are correct
              }
          } else {
              handleIncorrectAnswer(); // Handle incorrect answer (decrement lives)
              ui.draggable.draggable('option', 'revert', true); // Revert if answer is incorrect
          }
      }
  });

  // Other game logic and event handlers go here...
});



function open1Modal() {

  // Calculate the score based on remaining lives
   // Display the calculated score in the modal
   if(currentLevel<5){
    var modal = document.getElementById("myModal");
    modal.style.display = "block";
    $('.container').addClass('blur-background'); // Blur everything except the modal
    $('.bg').addClass('blur-background');
    $('.answerChoices').addClass('blur-background');
    $('.mathQuestion').addClass('blur-background');
   }
   else{
    var cong = document.getElementById("congratulationsModal");
    cong.style.display = "block";
    $('.container').addClass('blur-background'); // Blur everything except the modal
  $('.bg').addClass('blur-background');
  $('.answerChoices').addClass('blur-background');
  $('.mathQuestion').addClass('blur-background');
   }
  
  
}

  
function removeBlur() {
  $('.container').removeClass('blur-background');
  $('.bg').removeClass('blur-background');
  $('.answerChoices').removeClass('blur-background');
  $('.mathQuestion').removeClass('blur-background');
}


// JavaScript code to animate math questions and answer choices on page load
window.addEventListener('load', function() {
  animateMathQuestions();
});

// Function to animate math questions and answer choices
function animateMathQuestions() {
  // Add animation class to math questions
  document.querySelector('.mathQuestion').classList.add('animate-left');
  
  // Add animation class to answer choices
  let answerChoices = document.querySelectorAll('.answerChoice');
  answerChoices.forEach(choice => {
      choice.classList.add('animate-right');
  });
}




