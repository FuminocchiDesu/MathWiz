$(document).ready(function() {
    $('#registrationForm').submit(function(e) {
        e.preventDefault();

        var username = $('#username').val();
        var password = $('#password').val();
        var confirmPassword = $('#cpassword').val();

        // Check if password matches confirm password
        if (password !== confirmPassword) {
            $('#passwordError').text('Passwords do not match');
            $('#passwordError').addClass('error-message'); // Add error class
            return;
        } else {
            $('#passwordError').removeClass('error-message'); // Remove error class if no error
            $('#passwordError').text('');
        }

        // Send registration data to the server for XML update
        $.ajax({
            type: 'POST',
            url: 'register.php',
            data: {
                username: username,
                name: $('#name').val(),
                email: $('#email').val(),
                password: password
            },
            success: function(response) {
                if (response === 'success') {
                    $('#successModal').fadeIn();
                    $('.logo').addClass('blur'); // Add blur class to container
                    $('.bg').addClass('blur');
                    setTimeout(function() {
                        $('#successModal').fadeOut();
                        $('.logo').removeClass('blur'); // Remove blur class after 3 seconds
                        $('.bg').removeClass('blur');
                        window.location.href='index.html';
                    }, 3000);
                } else if (response === 'exists') {
                    $('#usernameError').text('Username already exists');
                    $('#usernameError').addClass('error-message'); // Add error class
                } else {
                    $('#usernameError').text('Error occurred');
                    $('#usernameError').addClass('error-message'); // Add error class
                }
            },
            error: function() {
                $('#usernameError').text('Error occurred');
                $('#usernameError').addClass('error-message'); // Add error class
            }
        });
    });

    // Login form submission logic (unchanged)
    $('#login-form').submit(function(e) {
        e.preventDefault();
        var username = $('#username').val();
        var password = $('#password').val();

        // Send login credentials to the server for authentication
        $.ajax({
            type: 'POST',
            url: 'login.php', // PHP script to handle login and XML data
            data: { username: username, password: password },
            success: function(response) {
                if(response === "success"){
                    // Handle successful login response
                    window.location.href='menu.html';
                    console.log(response); // Log the response from the server
                    // Redirect the user to the menu page or perform other actions
                }
                else{
                    $('#er').text('Incorrect Username or Password');
                    $('#er').addClass('error-message');
                }
            },
            error: function(xhr, status, error) {
                console.error('Error:', error); // Handle login error
            }
            
        });
    });
    
});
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
