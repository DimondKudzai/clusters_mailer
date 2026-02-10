const form = document.getElementById('mail-form');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const subject = document.getElementById('subject').value;
    const bodyText = document.getElementById('body').value;
    const body = `
     
     <section>
     <center>
     <img src="logo.jpg" alt="ClustersHub Logo" class="logo">
     <h2>${subject}</h2>
     <section>
     <p>${bodyText}</p>    
     </section>                                                
     <br>
     <a href="https://clustershub.co.zw/home">
     <button class="dashboardBtn">Clusters Hub Dasboard</button>
     </a>
     </center>
     </section>
     
    `;

    try {
        const response = await fetch('/api/send-email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ subject, body })
        });

        const result = await response.json();
        console.log(result);
        alert('Emails sent successfully');
    } catch (error) {
        console.error(error);
        alert('Error sending emails');
    }
});