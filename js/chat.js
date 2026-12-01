(() => {
    const form = document.getElementById("chat-form");
    const input = document.getElementById("chat-input");
    const messages = document.getElementById("chat-messages");
    const panel = document.getElementById("help-chat-panel");
    const launcher = document.getElementById("chat-launcher");
    const closeButton = document.getElementById("chat-close");
    if (!form || !input || !messages || !panel || !launcher || !closeButton) return;

    function openChat() {
        panel.hidden = false;
        launcher.setAttribute("aria-expanded", "true");
        input.focus();
    }

    function closeChat() {
        panel.hidden = true;
        launcher.setAttribute("aria-expanded", "false");
        launcher.focus();
    }

    launcher.addEventListener("click", openChat);
    closeButton.addEventListener("click", closeChat);
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !panel.hidden) closeChat();
    });

    const answers = [
        {
            keys: ["作品", "ページ", "見る", "どこ", "リンク", "デザイン"],
            text: "ページ上部の作品リンクから移動できます。デザインの記録は「デザイン思考・制作」、デジタル工作や制作記録は「デジタルファブリケーション」を選んでください。各ページからブラウザーの戻る操作でトップに戻れます。"
        },
        {
            keys: ["デジタル", "ファブ", "fab", "加工", "レーザー", "3d"],
            text: "デジタルファブリケーションは、デジタルデータを使ってものを作ることです。このサイトでは「デジタルファブリケーション」のリンクから関連する制作ページを見られます。"
        },
        {
            keys: ["デザイン", "思考", "アイデア"],
            text: "デザインやアイデアの記録を見たい場合は、トップページの「デザイン思考・制作」のリンクを開いてください。"
        },
        {
            keys: ["スマホ", "携帯", "画面", "見づら", "表示", "レイアウト"],
            text: "画面が狭いときは、ページを少し下へスクロールしてカード形式のリンクをタップしてください。文字が小さい場合は、ブラウザーの拡大操作も使えます。"
        },
        {
            keys: ["戻る", "トップ", "ホーム", "最初"],
            text: "各作品ページからトップへ戻るには、ブラウザーの戻る操作を使ってください。ページ内のロゴを押すとトップに戻れる場合もあります。"
        },
        {
            keys: ["開け", "見れ", "エラー", "動か", "表示されない", "リンク切れ"],
            text: "ページを再読み込みして、もう一度リンクを開いてみてください。解決しない場合は、利用中の端末と、どのリンクで起きたかを添えてサイト管理者へお知らせください。"
        },
        {
            keys: ["キーホルダー", "販売", "購入", "値段", "注文"],
            text: "キーホルダーの販売については、トップページの作品紹介とは別の案内ページをご確認ください。価格や在庫、注文方法が載っていない場合は、販売ページの管理者へお問い合わせください。"
        },
        {
            keys: ["こんにちは", "はじめまして", "hello"],
            text: "こんにちは。見たいページや困っていることを教えてください。作品ページの探し方や、スマートフォンでの見方をご案内できます。"
        },
        {
            keys: ["ありがとう", "助かった"],
            text: "どういたしまして。また分からないことがあれば気軽に聞いてください。"
        }
    ];

    function addMessage(text, kind) {
        const message = document.createElement("p");
        message.className = `chat-message chat-message--${kind}`;
        message.textContent = text;
        messages.appendChild(message);
        messages.scrollTop = messages.scrollHeight;
    }

    function replyTo(question) {
        const normalized = question.toLocaleLowerCase();
        const match = answers.find(({ keys }) => keys.some((key) => normalized.includes(key)));
        return match?.text ?? "質問をうまく読み取れませんでした。「作品ページの見方」「デジタルファブ」「スマホでの表示」のように、知りたい内容を短く言い換えてみてください。";
    }

    function send(text) {
        const question = text.trim();
        if (!question) return;
        addMessage(question, "user");
        addMessage(replyTo(question), "bot");
        input.value = "";
        input.focus();
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        send(input.value);
    });

    document.querySelectorAll(".chat-suggestion").forEach((button) => {
        button.addEventListener("click", () => send(button.textContent));
    });
})();

