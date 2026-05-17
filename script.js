 // --- JAVASCRIPT ---
        
        // Alternador do Modo Escuro
        const btnTema = document.getElementById('btn-tema');
        btnTema.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            if (document.body.classList.contains('dark-mode')) {
                btnTema.innerText = "☀️ Modo Claro";
            } else {
                btnTema.innerText = "🌓 Modo Escuro";
            }
        });

        // Monitoramento da Idade em tempo real
        const campoIdade = document.getElementById('idade');
        const grupoIdade = document.getElementById('campo-idade-grupo');

        campoIdade.addEventListener('input', function() {
            const valorIdade = parseInt(campoIdade.value);

            // Verifica se tem algo digitado e se é menor que 18
            if (!isNaN(valorIdade) && valorIdade < 18 && valorIdade >= 0) {
                grupoIdade.classList.add('aviso-menor'); // Ativa o alerta visual amarelo
            } else {
                grupoIdade.classList.remove('aviso-menor'); // Remove o alerta se for maior ou vazio
            }
        });

        // Envio do Formulário para o Formspree
        document.getElementById('meuFormulario').addEventListener('submit', async function(event) {
            event.preventDefault(); 

            const nome = document.getElementById('nome').value.trim();
            const estado = document.getElementById('estado').value;
            const idade = document.getElementById('idade').value.trim();

            const dadosParaPlanilha = {
                nome: nome,
                estado: estado,
                idade: Number(idade)
            };

            try {
                const resposta = await fetch('https://formspree.io/f/mqejzjje', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(dadosParaPlanilha)
                });

                if (resposta.ok) {
                    alert('Sucesso absoluto! Dados guardados no Formspree.');
                    this.reset(); 
                    grupoIdade.classList.remove('aviso-menor'); // Limpa a cor de aviso do campo
                } else {
                    alert('O Formspree recusou o envio. Verifique o status do seu link.');
                }

            } catch (erro) {
                alert('Erro de rede. Verifique sua conexão de internet.');
            }
        });