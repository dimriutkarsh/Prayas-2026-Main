const citizen = document.querySelector('#panel-user form');
const feedback = citizen.querySelector('[role=status]');
const submitLogin = citizen.querySelector('[type=submit]');
let challenge = '';
citizen.onsubmit = async event => {
  event.preventDefault();
  if(submitLogin.disabled) return;
  submitLogin.disabled = true;
  feedback.textContent = challenge ? 'Checking your code…' : 'Checking your account…';
  try {
    const data = challenge ? {challenge,code:citizen.otp.value.trim()} :
      {email:citizen.email.value.trim(),password:citizen.password.value};
    const response = await fetch('https://apuni-sarkar-smart-assist-backend.onrender.com/connect/citizen/'+(challenge?'verify':'start'),{
      method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)
    });
    if(!response.ok){
      feedback.textContent = response.status===429?'Please wait a minute before trying again.':
        response.status===401?(challenge?'Invalid or expired code. After five attempts request a new one.':'Check your email and password.'):
        'Sign-in unavailable. Please try again later.';
      return;
    }
    const result = await response.json();
    if(challenge && result.verified===true){
      citizen.reset();
      if(!result.ticket) throw Error();
      const handoff=document.createElement('form');
      handoff.method='post';
      handoff.action='https://apuni-sarkar-smart-assist-backend.onrender.com/citizen-entry';
      const ticket=document.createElement('input');
      ticket.type='hidden';
      ticket.name='ticket';
      ticket.value=result.ticket;
      handoff.append(ticket);
      document.body.append(handoff);
      handoff.submit();
      return;
    }
    if(!result.challenge) throw Error();
    challenge=result.challenge;
    citizen.password.value='';
    citizen.querySelector('fieldset').disabled=true;
    citizen.querySelector('fieldset').hidden=true;
    citizen.otp.disabled=false;
    citizen.querySelector('.code-step').hidden=false;
    feedback.textContent='Check your registered email. The code expires in 5 minutes.';
    submitLogin.textContent='Verify code and continue to passkey';
    citizen.otp.focus();
  } catch { feedback.textContent='Connection interrupted. Please try again.'; }
  finally { submitLogin.disabled=false; }
};