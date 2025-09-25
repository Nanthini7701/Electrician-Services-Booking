

     const calendarPopup = document.getElementById('calendarPopup');
    const paymentPopup = document.getElementById('paymentPopup');
    const selectedDate = document.getElementById('selectedDate');

    document.getElementById('openCalendar').addEventListener('click', () => {
      calendarPopup.style.display = 'flex';
    });

    function closeCalendar(){
      calendarPopup.style.display = 'none';
    }

    function setDate(){
      const dateValue = document.getElementById('datePicker').value;
      if(dateValue){
        const d = new Date(dateValue);
        selectedDate.textContent = d.toLocaleDateString();
      }
      closeCalendar();
    }

    document.getElementById('payNow').addEventListener('click', () => {
      paymentPopup.style.display = 'flex';
    });

    function closePayment(){
      paymentPopup.style.display = 'none';
    }