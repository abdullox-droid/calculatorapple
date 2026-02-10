(function(){
	const d = document.getElementById('display');
	const keys = document.querySelector('.keys');
	let expr = '';

	function upd(){ d.textContent = expr || '0' }

	keys.addEventListener('click', function(e){
		const b = e.target.closest('button'); if(!b) return;
		let a = b.dataset.action; if(a === 'X') a = '*';
		if(a === 'clear' || a === 'negate' || a === 'percent' || a === '.') return;

		if(a === '='){
			if(!expr) return;
	
			for(let i=0;i<expr.length;i++){
				const ch = expr[i];
				const ok = (ch>='0' && ch<='9') || ch==='+'||ch==='-'||ch==='*'||ch==='/'||ch==='('||ch===')' || ch===' ';
				if(!ok){ d.textContent='Error'; expr=''; return }
			}
			try{ const r = eval(expr); if(!isFinite(r)){ d.textContent='Error'; expr=''; return } expr = String(r); upd() }
			catch(e){ d.textContent='Error'; expr=''; }
			return;
		}

		if(a==='+'||a==='-'||a==='*'||a==='/'){
			if(!expr) return; const last = expr[expr.length-1]; if(last==='+'||last==='-'||last==='*'||last==='/') return; expr += a; upd(); return
		}

		if(a>='0'&&a<='9'){ expr += a; upd(); return }
	});

	upd();
})();

