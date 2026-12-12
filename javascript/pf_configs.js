class pfConfigs {
    constructor() {
    /** @type {boolean} */ this.refresh = !this.#getConfig("setting_pf_disableupdateinput", "pf_disableupdateinput", false);
    /** @type {boolean} */ this.autoRun = this.#getConfig("setting_pf_startinauto", "pf_startinauto", true);
    /** @type {boolean} */ this.dedupe = this.#getConfig("setting_pf_startwithdedupe", "pf_startwithdedupe", true);
    /** @type {boolean} */ this.rmUnderscore = this.#getConfig("setting_pf_startwithrmudscr", "pf_startwithrmudscr", true);
    /** @type {boolean} */ this.comma = this.#getConfig("setting_pf_appendcomma", "pf_appendcomma", true);
    /** @type {boolean} */ this.paste = this.#getConfig("setting_pf_onpaste", "pf_onpaste", true);
    /** @type {boolean} */ this.booru = this.#getConfig("setting_pf_booru", "pf_booru", true);
    }

    /** @returns {HTMLTextAreaElement[]} */
    get promptFields() {
        return this.#getPromptFields();
    }

    #getConfig(id, optKey, fallback) {
        const config = document.getElementById(id)?.querySelector("input[type=checkbox]");
        if (config != null) return config.checked;
        if (typeof opts === "object" && opts && optKey in opts) return Boolean(opts[optKey]);
        return fallback;
    }

    #getPromptFields() {
        const textareas = [];

        /** Expandable List of IDs in 1 place */
        const IDs = [
            "txt2img_prompt",
            "txt2img_neg_prompt",
            "img2img_prompt",
            "img2img_neg_prompt",
            "video_prompt",
            "video_neg_prompt",
            "audio_prompt",
            "audio_neg_prompt",
            "hires_prompt",
            "hires_neg_prompt",
        ];

        for (const id of IDs) {
            const textArea = document.getElementById(id)?.querySelector("textarea");
            if (textArea != null) textareas.push(textArea);
        }

        const ADetailer = ["script_txt2img_adetailer_ad_main_accordion", "script_img2img_adetailer_ad_main_accordion"];

        for (const id of ADetailer) {
            const fields = document.getElementById(id)?.querySelectorAll("textarea");
            if (fields == null) continue;
            for (const textArea of fields) {
                if (textArea.placeholder.length > 0) textareas.push(textArea);
            }
        }

        return textareas;
    }

    /** @returns {string[]} */
    static cacheCards() {
        const embText = document.getElementById("pf_embeddings")?.querySelector("textarea")?.value ?? "";
        const exclText =
            document.getElementById("setting_pf_exclusion")?.querySelector("textarea")?.value ??
            (typeof opts === "object" && opts && typeof opts.pf_exclusion === "string"
                ? opts.pf_exclusion
                : "score_1, score_2, score_3, score_7, score_8, score_9");
        const embeddings = embText.split("\n");
        const exclusions = exclText.split(",");
        const cards = [...embeddings, ...exclusions].map((t) => t.trim()).filter((t) => t);
        return [...new Set(cards)];
    }

    /** @returns {Map<RegExp, string>} */
    static getTagAlias() {
        const alias = new Map();

        const config =
            document.getElementById("setting_pf_alias")?.querySelector("textarea")?.value ??
            (typeof opts === "object" && opts && typeof opts.pf_alias === "string" ? opts.pf_alias : "");
        if (!config.includes(":")) return alias;

        for (const line of config.split("\n")) {
            const [tag, words] = line.split(":");
            alias.set(new RegExp(`^(${words})$`), tag);
        }

        return alias;
    }
}
