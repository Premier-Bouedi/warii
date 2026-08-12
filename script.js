let sens = "GM";

// Taux de conversion
const TAUX_GM = 0.0145; // 100 000 FCFA = 1450 Dhs
const TAUX_MG = 61.0425; // 1 Dhs = 61.04 FCFA
const NUMERO_WHATSAPP = "212614717917";

const btnGM = document.getElementById('btnGM');
const btnMG = document.getElementById('btnMG');
const amount = document.getElementById('amount');
const inputUnit = document.getElementById('inputUnit');
const result = document.getElementById('result');
const resultUnit = document.getElementById('resultUnit');
const info = document.getElementById('info');
const flagAccent = document.getElementById('flagAccent');
const nom = document.getElementById('nom');
const ref = document.getElementById('ref');
const wa = document.getElementById('wa');
const btnAide = document.getElementById('btnAide');

// Toggle sens
if (btnGM) btnGM.addEventListener('click', () => setSens('GM'));
if (btnMG) btnMG.addEventListener('click', () => setSens('MG'));

function setSens(dir) {
    sens = dir;
    if (btnGM) btnGM.classList.toggle('active', dir == "GM");
    if (btnMG) btnMG.classList.toggle('active', dir == "MG");
    if (inputUnit) inputUnit.innerText = dir == "GM" ? "FCFA" : "Dhs";
    if (resultUnit) resultUnit.innerText = dir == "GM" ? "Dhs" : "FCFA";
    if (flagAccent) flagAccent.className = "flag-accent " + (dir == "GM" ? "gm" : "mg");
    effectuerCalcul(); // Recalculer automatiquement lors du changement de sens
}

// Calcul automatique
function effectuerCalcul() {
    if (!amount || !result || !info || !inputUnit || !resultUnit) {
        return;
    }

    let montant = parseFloat(amount.value) || 0;
    if (montant <= 0) {
        result.value = "";
        info.innerText = "";
        return;
    }

    let res = 0;
    if (sens == "GM") {
        res = montant * TAUX_GM;
        info.innerText = "Taux appliqué: 100 000 FCFA = 1450 Dhs";
    } else {
        res = montant * TAUX_MG;
        info.innerText = "Taux du jour: 1 Dhs = 61.04 FCFA";
    }
    result.value = res.toLocaleString('fr-FR') + " " + (sens == "GM" ? "Dhs" : "FCFA");
}

if (amount) {
    amount.addEventListener("input", effectuerCalcul);
}

const calc = document.getElementById('calc');
if (calc) {
    calc.addEventListener("click", effectuerCalcul);
}

// Envoi WhatsApp
if (wa) {
    wa.addEventListener('click', () => {
        let msg = `*NOUVELLE TRANSACTION WARI EXPRESS*%0A%0A`;
        msg += `*Nom:* ${nom?.value || 'Non renseigné'}%0A`;
        msg += `*Ref Transaction:* ${ref?.value || 'Non renseigné'}%0A`;
        msg += `*Sens:* ${sens == "GM" ? "Gabon → Maroc" : "Maroc → Gabon"}%0A`;
        msg += `*Montant Envoyé:* ${amount.value || 0} ${inputUnit.innerText}%0A`;
        msg += `*Montant Reçu:* ${result.value || '0'}%0A`;
        msg += `--------------------------------%0A`;
        msg += `Envoyé le ${new Date().toLocaleString('fr-FR')}`;

        window.open(`https://wa.me/${NUMERO_WHATSAPP}?text=${msg}`, '_blank');
    });
}

// Aide
if (btnAide) {
    btnAide.addEventListener('click', () => {
        alert("Aide Wari Express:\n\n1. Choisissez le sens\n2. Entrez montant\n3. Cliquez CALCULER\n4. Remplissez Nom + Ref\n5. Envoyez via WhatsApp");
    });
}

// Copier le texte
function copyText(text, btn) {
    navigator.clipboard.writeText(text).then(() => {
        const originalText = btn.innerText;
        btn.innerText = "Copié !";
        btn.style.background = "var(--or)";
        btn.style.color = "var(--violet)";
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.background = "";
            btn.style.color = "";
        }, 2000);
    });
}

function previewImage(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            // Remplace 'preview-img' par l'ID de ton élément <img> si tu en as un
            const preview = document.getElementById('preview-img');
            if (preview) {
                preview.src = e.target.result;
                preview.style.display = 'block';
            }
        }
        reader.readAsDataURL(file);
    }
}