(() => {
  const sb = window.vandSupabase;
  const tools = document.querySelector('header .tools');
  if (!tools || !sb) return;
  const link = document.createElement('a');
  link.href = 'auth.html';
  link.textContent = 'Sign in';
  link.style.cssText = 'font-size:12px;text-decoration:none;padding:8px 11px;border:1px solid currentColor;border-radius:3px;white-space:nowrap';
  const menu = tools.querySelector('#menu');
  tools.insertBefore(link, menu || null);
  async function paint(session) {
    if (!session?.user) { link.textContent='Sign in'; link.href='auth.html'; return; }
    link.textContent='My account'; link.href='account.html';
    const {data:roles}=await sb.from('user_roles').select('role').eq('user_id',session.user.id);
    if (roles?.some(x=>x.role==='admin')) { link.textContent='Admin'; link.href='admin.html'; return; }
    const {data:perms}=await sb.from('employee_permissions').select('permission').eq('user_id',session.user.id).limit(1);
    if (perms?.length) { link.textContent='Dashboard'; link.href='employee.html'; }
  }
  sb.auth.getSession().then(({data})=>paint(data.session));
  sb.auth.onAuthStateChange((_event,session)=>setTimeout(()=>paint(session),0));
})();