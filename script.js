document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. DADOS DO CONTATO (Atualizado para Salesio de Souza) ---
    const vcard_data = {
        begin: 'BEGIN:VCARD\nVERSION:3.0\n',
        nome: 'FN:Salesio de Souza\n',
        nomeFormatado: 'N:de Souza;Salesio;;;\n',
        titulo: 'TITLE:Professor & Empreendedor Digital\n',
        tel: 'TEL;TYPE=CELL,VOICE:+5546999765576\n', // Número atualizado do index.html
        email: 'EMAIL;TYPE=INTERNET:salesioninja@gmail.com\n',
        site: 'URL;TYPE=Site:https://acessaronline.com.br\n',
        instagram: 'URL;TYPE=Instagram:https://instagram.com/professor.salesio\n',
        youtube: 'URL;TYPE=YouTube:https://youtube.com/@salesioninja\n',
        tiktok: 'URL;TYPE=TikTok:https://tiktok.com/@salesio_ninja\n',
        end: 'END:VCARD'
    };

    // --- 2. GERA O QR CODE (Nova Lógica sem jQuery) ---
    const vcard_qr_string = 
        vcard_data.begin +
        vcard_data.nome +
        vcard_data.tel +
        vcard_data.email +
        vcard_data.site +
        vcard_data.instagram +
        vcard_data.youtube +
        vcard_data.tiktok +
        vcard_data.end;

    const qrImg = document.getElementById('qr-code-img');
    if (qrImg) {
        const qrData = encodeURIComponent(vcard_qr_string);
        // Usa uma API externa para gerar o QR Code, já que a biblioteca não está carregada
        qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${qrData}&color=1e293b&bgcolor=ffffff&qzone=1`;
        qrImg.alt = "QR Code para salvar contato de Salesio de Souza";
    } else {
        console.error("Elemento da imagem do QR Code (qr-code-img) não encontrado.");
    }

    // --- 3. LÓGICA DO BOTÃO (ID corrigido para 'save-contact-btn') ---
    // Note que o seu index.html usa um <a>, mas o script funciona em <a> ou <button>
    const btn = document.getElementById('save-contact-btn');
    
    if (btn) {
        btn.addEventListener('click', function (e) {
          e.preventDefault(); // Previne a navegação padrão do link '#'

          // Dados do vCard para o botão (com quebra de linha \r\n)
          const vcard_btn = [
            'BEGIN:VCARD',
            'VERSION:3.0',
            vcard_data.nomeFormatado.replace('\n', '\r\n'),
            vcard_data.nome.replace('\n', '\r\n'),
            vcard_data.titulo.replace('\n', '\r\n'),
            vcard_data.tel.replace('\n', '\r\n'),
            vcard_data.email.replace('\n', '\r\n'),
            'URL:https://acessaronline.com.br\r\n', // URL do site principal
            vcard_data.end.replace('\n', '\r\n')
          ].join(''); // Já estamos usando \r\n, então só juntamos

          const dataUrl = 'data:text/vcard;charset=utf-8,' + encodeURIComponent(vcard_btn);

          // Tenta abrir em nova aba (melhor para mobile abrir no app de contatos)
          const win = window.open(dataUrl, '_blank', 'noopener');
          
          if (!win) {
            // Fallback: criar e clicar em link temporário (para caso de bloqueador de popup)
            const a = document.createElement('a');
            a.href = dataUrl;
            a.target = '_blank';
            // Adiciona o atributo download para o fallback
            a.download = "salesio-de-souza.vcf"; 
            document.body.appendChild(a);
            a.click();
            a.remove();
          }
        });
    } else {
        console.error("Botão de salvar (save-contact-btn) não encontrado.");
    }
});

