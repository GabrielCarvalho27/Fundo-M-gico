
function setLoading(isLoading) {
    const btn = document.getElementById('generate-btn');
    const btnSpan = document.getElementById('btn-text');

    if (isLoading) {
        btn.setAttribute('disabled', 'disabled');
        btnSpan.innerHTML = 'Gerando Background...';
    } else {
        btn.removeAttribute('disabled');
        btnSpan.innerHTML = 'Gerar Background Mágico';
    }
}

document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('.form-group');
    const textArea = document.getElementById('description');
    const htmlCode = document.getElementById('html-code');
    const cssCode = document.getElementById('css-code');
    const previewSection = document.getElementById('preview-section');

    form.addEventListener('submit', async function (event) {
        event.preventDefault();

        const description = textArea.value.trim();
        if (!description) {
            return;
        }

        setLoading(true);

        try {
            const response = await fetch('https://gabcarvalho.app.n8n.cloud/webhook/gerador-fundo', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ description })
            });

            const contentType = response.headers.get("content-type");
            if (contentType && contentType.indexOf("application/json") !== -1) {
                const data = await response.json();
                console.log(data);

                htmlCode.textContent = data.html || "";
                cssCode.textContent = data.style || "";

                previewSection.style.display = "block";
                previewSection.innerHTML = data.html || "";

                let styleTag = document.getElementById("dynamic-style")

                if (styleTag) styleTag.remove();

                if (data.style) {
                    styleTag = document.createElement('style');
                    styleTag.id = 'dynamic-style';

                    styleTag.textContent = data.style;
                    document.head.appendChild(styleTag);
                }
            } else {
                const text = await response.text();
                console.error("A API não retornou um JSON válido:", text);
                htmlCode.textContent = "Erro: A API não retornou um JSON válido.";
                cssCode.textContent = text;
            }

        } catch (error) {
            console.error('Erro ao gerar o fundo', error)
            htmlCode.textContent = "Não consegui gerar o código HTML, tente novamente";
            cssCode.textContent = "Não consegui gerar o código CSS, tente novamente"
            previewSection.innerHTML = ""

        } finally {
            setLoading(false);
        }
    });
});