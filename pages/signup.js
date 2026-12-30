const signupProject = {
  url: 'https://tcazucnojamghnklhizl.supabase.co',
  key: 'sb_publishable_ZNjqhgZHNEsxDVAY3_ZYlA_exqkZXR3',
};


const signupForm=document.querySelector('#signup');
signupForm.closest('dialog').addEventListener('close',()=>{signupForm.reset();signupForm.querySelector('[role=status]').textContent=''});
signupForm.onsubmit=async e=>{
 e.preventDefault();
 const [email,password,confirm]=signupForm.querySelectorAll('input');
 const msg=signupForm.querySelector('[role=status]');
 const submit=signupForm.querySelector('[type=submit]');
 if(password.value!==confirm.value){msg.textContent='Passwords do not match.';return}
 submit.disabled=true;
 msg.textContent='Creating your account…';
 try{
  const result=await fetch(signupProject.url+'/auth/v1/signup?redirect_to='+encodeURIComponent('https://dimriutkarsh.github.io/Prayas-2026-Main/pages/login.html'),{
   method:'POST', headers:{apikey:signupProject.key,'Content-Type':'application/json'},
   body:JSON.stringify({email:email.value.trim(),password:password.value,data:{privacy_version:'1',consent_at:new Date().toISOString()}})
  });
  if(!result.ok){msg.textContent=result.status===429?'Please wait before trying again.':'Could not create your account. Check your details or try again later.';return}
  signupForm.reset();
  msg.textContent='Check your inbox for a verification link. If already registered, sign in.';
 }catch{msg.textContent='Connection failed. Please try again.'}
 finally{submit.disabled=false}
};
