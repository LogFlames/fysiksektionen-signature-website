let cachedTemplate = null;

async function getTemplate() {
	if (cachedTemplate) return cachedTemplate;
	return fetch('signature.html').then(function(response) {
		return response.text();
	}) .then(function (text) {
		cachedTemplate = text;
		return text;
	}).catch(function(err) {
		console.log('Could not fetch signature template.', err);
	});
}

function getSignature(template) {
	var signatureFields = ['name', 'job', 'year', 'mail', 'phone', 'logo'];

	return template.replace(
		new RegExp("\\$" + signatureFields.join('|\\$'), 'gi'),
		function (match) {
			var id = match.substring(1);
			if (id === 'logo') return document.getElementById('namnd').value;
			return document.getElementById(id).value;
		}
	);
}

async function writeSignature() {
	const template = await getTemplate();
	if (!template) return;

	const signature = getSignature(template);

	document.getElementById("preview").innerHTML = signature;
}

function copySignature() {
	const button = document.querySelector('button');
	const htmlContent = document.getElementById("preview").innerHTML;
	const blob = new Blob([htmlContent], { type: 'text/html' });
	const item = new ClipboardItem({ 'text/html': blob });

	navigator.clipboard.write([item]).then(function () {
		button.textContent = 'Kopierad!';
		setTimeout(function () {
			button.textContent = 'Kopiera signatur';
		}, 2000);
	}).catch(function (err) {
		console.error('Error copying to clipboard:', err);
	});
}
