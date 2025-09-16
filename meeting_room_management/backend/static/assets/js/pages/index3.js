
    // Get the input elements
    const startTimeInput = document.getElementById('start_time');
    const durationInput = document.getElementById('duration');
    const endTimeInput = document.getElementById('end_time');

    // Add event listener to calculate end time when the start time or duration changes
    startTimeInput.addEventListener('change',calculateEndTime);
    durationInput.addEventListener('input',calculateEndTime);

    function calculateEndTime() {
      const startTime = new Date(startTimeInput.value);
      const duration = parseInt(durationInput.value);

      if (!isNaN(startTime.getTime()) && !isNaN(duration)) {
        const endTime = new Date(startTime.getTime() + duration * 60000);
        endTimeInput.value = formatDateTime(endTime);
      } else {
        endTimeInput.value = '';
      }
    }

    // Format the date and time as "YYYY-MM-DDTHH:mm"
    function formatDateTime(dateTime) {
      const year = dateTime.getFullYear();
      const month = padZero(dateTime.getMonth() + 1);
      const day = padZero(dateTime.getDate());
      const hours = padZero(dateTime.getHours());
      const minutes = padZero(dateTime.getMinutes());
      return `${year}-${month}-${day}T${hours}:${minutes}`;
    }

    // Pad a number with leading zero if it is less than 10
    function padZero(number) {
      return number < 10 ? '0' + number : number;
    }
 

  
    function updateTime() {
      const currentTimeElement = document.getElementById('current-time');
      const currentDate = new Date();
      const timeOptions = { hour: 'numeric',minute: 'numeric',second: 'numeric' };
      const formattedTime = currentDate.toLocaleTimeString(undefined,timeOptions);
      const formattedDate = currentDate.toLocaleDateString();

      currentTimeElement.textContent = 'Time: ' + formattedTime + ' ' + formattedDate;
    }

    // Update the time every second
    setInterval(updateTime,1000);

    // Initial update
    updateTime();
  

  
    // Function to get the current time in the format required for the input field
    function getCurrentTime() {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2,'0');
      const day = String(now.getDate()).padStart(2,'0');
      const hours = String(now.getHours()).padStart(2,'0');
      const minutes = String(now.getMinutes()).padStart(2,'0');
      const currentTime = `${year}-${month}-${day}T${hours}:${minutes}`;
      return currentTime;
    }

    // Set the value of the "Start Time" field to the current time when the form is shown
    function showForm() {
      const startTimeInput = document.getElementById('start_time');
      startTimeInput.value = getCurrentTime();
      document.getElementById('popup-container').style.display = 'flex';
    }

    // Function to close the form
    function closeForm() {
      document.getElementById('popup-container').style.display = 'none';
    }

    // Function to handle form submission
    document.getElementById('createForm').addEventListener('submit',function (event) {
      event.preventDefault(); // Prevent form from submitting and refreshing the page

      // Perform any necessary form processing here

      closeForm(); // Close the form
    });
  

 
    $(document).ready(function () {
      // Fetch users and populate dropdown
      function fetchUsers() {
        $.ajax({
          url: '/users/',
          type: 'GET',
          success: function (response) {
            // Handle success response
            var users = response;
            populateUserDropdown(users);
          },
          error: function (xhr,textStatus,errorThrown) {
            // Handle error response
            console.log(xhr.responseText);
          }
        });
      }

      // Populate user dropdown
      function populateUserDropdown(users) {
        var userDropdown = $('#user_id');
        userDropdown.empty();

        users.forEach(function (user) {
          var option = $('<option></option>');
          option.val(user.id);
          option.text(user.first_name + " " + user.last_name);
          userDropdown.append(option);
        });
      }

      // Load users and populate dropdown on page load
      fetchUsers();
    });



 
    $(document).ready(function () {
      // Fetch meeting rooms and populate dropdown
      function fetchMeetingRooms() {
        $.ajax({
          url: '/meeting_rooms/',
          type: 'GET',
          success: function (response) {
            // Handle success response
            var meetingRooms = response;
            populateMeetingRoomDropdown(meetingRooms);
          },
          error: function (xhr,textStatus,errorThrown) {
            // Handle error response
            console.log(xhr.responseText);
          }
        });
      }

      // Populate meeting room dropdown
      function populateMeetingRoomDropdown(meetingRooms) {
        var meetingRoomDropdown = $('#meeting_room_id');
        meetingRoomDropdown.empty();

        meetingRooms.forEach(function (meetingRoom) {
          var option = $('<option></option>');
          option.val(meetingRoom.id);
          option.text(meetingRoom.name);
          meetingRoomDropdown.append(option);
        });
      }

      // Load meeting rooms and populate dropdown on page load
      fetchMeetingRooms();
    });

  
 
    // Function to show alert box
    function showAlert(message,isSuccess) {
      var alertBox = document.getElementById('alertBox');
      var alertText = document.getElementById('alertText');
      alertText.textContent = message;

      if (isSuccess) {
        alertText.classList.add('alert-success');
      } else {
        alertText.classList.add('alert-error');
      }

      alertBox.style.display = 'flex';

      // Hide the alert box when OK button is clicked
      var alertButton = document.getElementById('alertButton');
      alertButton.onclick = function () {
        alertBox.style.display = 'none';
        alertText.classList.remove('alert-success');
        alertText.classList.remove('alert-error');
      };
    }

    $(document).ready(function () {
      // Create booking form submission
      $('#createForm').submit(function (event) {
        event.preventDefault();
        createBooking();
      });

      function createBooking() {
        var bookingData = {
          user_id: $('#user_id').val(),
          meeting_room_id: $('#meeting_room_id').val(),
          start_time: $('#start_time').val(),
          end_time: $('#end_time').val(),
          notes: $('#notes').val(),
          status: $('#status').val()
        };

        $.ajax({
          url: '/bookings/',
          type: 'POST',
          data: JSON.stringify(bookingData),
          contentType: 'application/json',
          success: function (response) {
            showAlert('Booking created successfully',true);
            $('#createForm')[0].reset();

            // Redirect to the table page
            // window.location.href = 'booking_get.html';
          },
          error: function (error) {
            showAlert('Error creating Booking',false);
            console.log(error);
          }
        });
      }
    });
  