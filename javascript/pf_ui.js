class pfUI {
	/** @param {string} text @param {string} hint @returns {HTMLButtonElement} */
	static #button(text, hint) {
		const button = document.createElement("button");
		button.classList.add("lg", "secondary", "gradio-button");
		button.textContent = text;
		if (hint) button.title = hint;
		return button;
	}

	/** @param {boolean} value @param {string} text @returns {HTMLLabelElement} */
	static #checkbox(value, text) {
		const srcLabel = document.getElementById("pf_checkbox")?.querySelector("label");
		let label;
		if (srcLabel) {
			label = srcLabel.cloneNode(true);
			label.removeAttribute("id");
		} else {
			label = document.createElement("label");
			const input = document.createElement("input");
			input.type = "checkbox";
			const span = document.createElement("span");
			label.appendChild(input);
			label.appendChild(span);
		}
		label.classList.add("pf-checkbox");

		const input = label.querySelector("input[type='checkbox']") || label.children[0];
		const span = label.querySelector("span") || label.children[1];
		input.checked = value;
		span.textContent = text;

		return label;
	}

	/**	@param {boolean} autoRun @param {boolean} dedupe @param {boolean} rmUnderscore @returns {HTMLDivElement} */
	static setupUIs(autoRun, dedupe, rmUnderscore) {
		const formatter = document.createElement("div");
		formatter.id = "le-formatter";

		const autoCB = this.#checkbox(autoRun, "Auto Format");
		const dedupeCB = this.#checkbox(dedupe, "Remove Duplicates");
		const underscoreCB = this.#checkbox(rmUnderscore, "Remove Underscores");

		const manualBtn = this.#button("Format", "Manually Format the Prompts");
		manualBtn.style.display = autoRun ? "none" : "flex";
		const refreshBtn = this.#button("Reload", "Reload Exclusion & Alias");
		refreshBtn.style.display = rmUnderscore ? "flex" : "none";

		formatter.appendChild(autoCB);
		formatter.appendChild(manualBtn);
		formatter.appendChild(dedupeCB);
		formatter.appendChild(underscoreCB);
		formatter.appendChild(refreshBtn);

		formatter.auto = autoCB.querySelector("input[type='checkbox']") || autoCB.children[0];
		formatter.manual = manualBtn;
		formatter.dedupe = dedupeCB.querySelector("input[type='checkbox']") || dedupeCB.children[0];
		formatter.underscore = underscoreCB.querySelector("input[type='checkbox']") || underscoreCB.children[0];
		formatter.refresh = refreshBtn;

		return formatter;
	}
}
