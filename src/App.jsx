import { useState, useEffect } from "react";

const SECTIONS = [
  {
    id: "geo", emoji: "🌏", label: "地理",
    accent: "#1b6e38", bg: "#f0faf4", headerBg: "#2d8a4e", borderColor: "#a8d5b5",
    typeA: [
      {
        no: 1, theme: "移住促進パンフレット",
        task: "あなたはある市の職員です。若者の移住を促すパンフレットを作成してください。地域の自然・産業・生活環境の特徴を盛り込むこと。",
        A: "地理的特徴を複数取り上げ、移住のメリットが具体的に伝わる内容になっている",
        B: "地域の特徴は挙げられているが、移住を促す説得力が不足している",
        C: "条件は満たしているが、内容が表面的または事実に誤りがある"
      },
      {
        no: 2, theme: "気候変動への手紙",
        task: "気候変動の影響を受けている地域（例：南太平洋の島国）に住む人物になりきって、日本の中学生へ手紙を書いてください。",
        A: "気候変動の具体的な影響を挙げ、その地域の立場に立った切実な表現になっている",
        B: "気候変動への言及はあるが、地域の実態や感情が伝わりにくい",
        C: "手紙の形式は整っているが、気候変動との関連が薄い"
      },
      {
        no: 3, theme: "住民会議の意見書",
        task: "あなたの地域に大型工場を誘致するかどうかの住民会議が開かれます。賛成または反対の立場で、主張と根拠3つをまとめた意見書を作成してください。",
        A: "立場を明確にし、地理的・経済的・環境的など複数の視点から根拠を示している",
        B: "立場は明確だが、根拠が一面的または説明が浅い",
        C: "賛否の立場はあるが、根拠が感想レベルにとどまっている"
      },
      {
        no: 4, theme: "外国人向け観光ガイド",
        task: "外国人観光客向けに、自分が住む地域の観光ガイドを作成してください。地域の地理的特徴・名所・文化の特色を盛り込むこと。",
        A: "地理的特徴と名所・文化を関連づけて説明し、外国人に伝わる表現を工夫している",
        B: "地域の情報は挙げられているが、地理との関連づけが弱い",
        C: "情報が羅列されているだけで、案内としての構成が不十分"
      },
      {
        no: 5, theme: "気候と生活の返信レター",
        task: "熱帯雨林気候の国に住む外国の友人から「日本の生活について教えて」と手紙が届きました。日本の気候と生活様式の関係を説明する返事を書いてください。",
        A: "気候の特徴と生活様式の関係を複数の事例で説明し、相手に伝わる表現になっている",
        B: "気候への言及はあるが、生活との関係の説明が浅い",
        C: "日本の生活は書かれているが、気候との結びつきが見えない"
      }
    ],
    typeB: {
      theme: "気候と生活の関係図",
      keywords: ["季節風", "太平洋側", "日本海側", "梅雨", "台風", "農業", "降水量"],
      task: "上のキーワードをすべて使って、日本の気候の特徴と人々の生活との関係を説明する図（概念図・矢印図など）を作りましょう。",
      A: "全キーワードを正確に使い、気候と生活の因果関係が図で明確に示されている",
      B: "キーワードは使われているが、関係性の説明が不十分または一部不正確",
      C: "キーワードを並べているだけで、関係や構造が示されていない"
    }
  },
  {
    id: "hist", emoji: "📜", label: "歴史",
    accent: "#7a4a00", bg: "#fdf6e8", headerBg: "#b86d00", borderColor: "#e0c080",
    typeA: [
      {
        no: 1, theme: "老中の提言書",
        task: "あなたは江戸幕府の老中です。欧米列強からの開国要求に対してどう対応すべきか、将軍への提言書を書いてください。",
        A: "時代背景を踏まえ、複数の選択肢とその得失を示した上で立場を明確にしている",
        B: "立場は示されているが、時代状況を踏まえた根拠が弱い",
        C: "提言の形式は整っているが、歴史的背景への言及が不十分"
      },
      {
        no: 2, theme: "黒船来航・立場別コメント",
        task: "黒船来航の様子を、①幕府の役人、②江戸の商人、③農村の農民、それぞれの立場から一言コメントとして書いてください。",
        A: "3つの立場それぞれの状況・感情・利害を具体的に反映した表現になっている",
        B: "立場の違いは表現されているが、一部の視点が薄い",
        C: "3つのコメントは書かれているが、立場の違いが表現できていない"
      },
      {
        no: 3, theme: "文明開化の広報チラシ",
        task: "あなたは明治政府の広報担当です。文明開化の政策（洋服・洋食・学制など）を一般市民にわかりやすく伝えるチラシを作成してください。",
        A: "政策の内容を正確に示し、一般市民の目線に立ったわかりやすい表現になっている",
        B: "政策への言及はあるが、市民向けのわかりやすさが不十分",
        C: "文明開化の政策名は挙げられているが、説明が不正確または表面的"
      },
      {
        no: 4, theme: "戦時中の日記（比較）",
        task: "太平洋戦争中の日本の中学生とアメリカの中学生、それぞれの立場で1日の日記を書いてください（各5〜8行程度）。",
        A: "両者の立場・生活状況の違いを具体的に描写し、戦時中の実態が伝わる内容になっている",
        B: "2つの日記は書かれているが、立場の違いや時代背景の描写が不十分",
        C: "形式は整っているが、内容が現代的な感覚に偏っている"
      },
      {
        no: 5, theme: "身分制度のかわら版",
        task: "江戸時代の身分制度（士農工商）について、江戸の庶民にわかりやすく説明するかわら版（新聞風読み物）を作成してください。",
        A: "身分制度の仕組みを正確に説明し、庶民向けのわかりやすい表現・構成を工夫している",
        B: "身分制度の説明はあるが、史実の正確さまたはわかりやすさが不足",
        C: "かわら版の形式は整っているが、内容が教科書の丸写しにとどまっている"
      }
    ],
    typeB: {
      theme: "第二次世界大戦の経緯図",
      keywords: ["世界恐慌", "ファシズム", "日中戦争", "三国同盟", "真珠湾攻撃", "原子爆弾", "連合国"],
      task: "上のキーワードをすべて使って、第二次世界大戦が起こった経緯と結末を説明する図を作りましょう。出来事の順序や因果関係がわかるように表現すること。",
      A: "全キーワードを正確に使い、出来事の因果関係や順序が図で明確に示されている",
      B: "キーワードは使われているが、因果関係や順序の説明が不十分",
      C: "キーワードを並べているだけで、流れや関係が示されていない"
    }
  },
  {
    id: "civic", emoji: "🏛️", label: "公民",
    accent: "#1a4a82", bg: "#eef4fb", headerBg: "#2461a8", borderColor: "#90b8e0",
    typeA: [
      {
        no: 1, theme: "校則変更の意見文",
        task: "あなたが変えたいと思う学校のルールを一つ選び、変更を求める意見文を書いてください。理由を3つ以上挙げること。",
        A: "変更理由が3つ以上挙げられ、権利・学校生活への影響など多面的な視点で論じている",
        B: "変更理由は挙げられているが、根拠が感想レベルにとどまっている",
        C: "意見文の形式は整っているが、理由が3つ未満または内容が薄い"
      },
      {
        no: 2, theme: "消費者センターへの相談文",
        task: "インターネットで購入した商品が説明と全く異なるものでした。消費者センターへの相談文を書いてください。",
        A: "問題の状況を整理し、消費者の権利などに触れながら相談内容を具体的に記している",
        B: "状況の説明はあるが、消費者の権利や制度への言及が弱い",
        C: "相談文の形式は整っているが、内容が感情的な訴えにとどまっている"
      },
      {
        no: 3, theme: "市長への提案文",
        task: "あなたの町では空き家が増えて問題になっています。市長に向けて、空き家を活用するアイデアを2〜3つ提案する文章を書いてください。",
        A: "空き家問題の現状を踏まえ、具体的かつ実現可能性のある提案を2〜3つ示している",
        B: "提案は挙げられているが、問題の背景や実現可能性への検討が不十分",
        C: "提案の形式は整っているが、内容が既存事例の羅列にとどまっている"
      },
      {
        no: 4, theme: "SNS啓発ポスター",
        task: "SNS上での誹謗中傷問題について、中学生に向けた啓発ポスターのデザイン案（キャッチコピー＋説明文＋イラストの構成メモ）を作成してください。",
        A: "キャッチコピーが効果的で、問題の深刻さと行動の呼びかけが伝わる構成になっている",
        B: "構成要素は揃っているが、訴求力や具体性に欠ける",
        C: "形式は整っているが、メッセージが伝わりにくいまたは内容が表面的"
      },
      {
        no: 5, theme: "生徒会選挙マニフェスト",
        task: "学校の生徒会選挙に立候補することになりました。生徒全員が読みたくなるような選挙マニフェスト（公約3つ以上）を作成してください。",
        A: "生徒の実情に沿った公約を3つ以上挙げ、具体的な取り組み方法まで示している",
        B: "公約は3つ挙げられているが、実現方法や根拠が不明確",
        C: "公約の羅列にとどまり、説得力や具体性が不十分"
      }
    ],
    typeB: {
      theme: "日本の政治の仕組み図",
      keywords: ["国会", "内閣", "裁判所", "三権分立", "選挙", "国民主権", "法律", "違憲審査"],
      task: "上のキーワードをすべて使って、日本の政治の仕組み（三権の関係）を説明する図を作りましょう。それぞれの機関が何をしているか、どうつながっているかがわかるように表現すること。",
      A: "全キーワードを正確に使い、三権それぞれの役割と相互関係が図で明確に示されている",
      B: "キーワードは使われているが、三権の関係性の説明が不十分または不正確",
      C: "キーワードを並べているだけで、仕組みや関係が示されていない"
    }
  }
];

const RUBRIC_META = [
  { grade: "A", label: "よくできている", bg: "#e8f5e9", bar: "#4caf50", text: "#1b5e20" },
  { grade: "B", label: "できている",     bg: "#fff8e1", bar: "#ffc107", text: "#7a5500" },
  { grade: "C", label: "もう少し",       bg: "#fce4ec", bar: "#e57373", text: "#8b0000" }
];

function RubricRow({ task }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr" }}>
      {RUBRIC_META.map((r, i) => (
        <div key={r.grade} style={{
          padding: "10px 12px",
          background: r.bg,
          borderTop: `3px solid ${r.bar}`,
          borderRight: i < 2 ? "1px solid #f0f2f5" : "none"
        }}>
          <div style={{ fontWeight: 700, color: r.text, fontSize: 12, marginBottom: 4 }}>
            {r.grade}　{r.label}
          </div>
          <div style={{ fontSize: 11.5, color: "#444", lineHeight: 1.65 }}>
            {task[r.grade]}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("geo");

  useEffect(() => {
    if (!document.getElementById("zen-maru")) {
      const link = document.createElement("link");
      link.id = "zen-maru";
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@400;500;700&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  const section = SECTIONS.find(s => s.id === activeTab);

  return (
    <div style={{ fontFamily: "'Zen Maru Gothic', 'Hiragino Sans', sans-serif", background: "#f7f8fa", minHeight: "100vh", padding: "24px 16px" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>

        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ display: "inline-block", background: "#e8edf5", borderRadius: 20, padding: "4px 14px", fontSize: 12, color: "#5a6880", marginBottom: 10, letterSpacing: "0.08em" }}>
            中学校社会科
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "#1e2a3a", margin: "0 0 10px", lineHeight: 1.5 }}>
            パフォーマンステスト 課題例＆ルーブリック集
          </h1>
          <p style={{ fontSize: 13, color: "#6b7a8d", lineHeight: 1.9, maxWidth: 560, margin: "0 auto" }}>
            タイプA：場面・立場の設定で「知識を使う」課題<br/>
            タイプB：キーワードを使って概念のつながりを表現する課題
          </p>
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
          {SECTIONS.map(s => {
            const active = s.id === activeTab;
            return (
              <button key={s.id} onClick={() => setActiveTab(s.id)} style={{
                flex: 1, padding: "11px 6px",
                borderRadius: 10,
                border: active ? `2px solid ${s.headerBg}` : "2px solid #dde3ec",
                background: active ? s.headerBg : "#fff",
                color: active ? "#fff" : "#5a6880",
                fontFamily: "inherit", fontSize: 15, fontWeight: 700,
                cursor: "pointer", transition: "all 0.18s",
                boxShadow: active ? `0 2px 8px ${s.headerBg}44` : "none"
              }}>
                {s.emoji} {s.label}
              </button>
            );
          })}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
          <div style={{ background: section.headerBg, color: "#fff", borderRadius: 6, padding: "3px 12px", fontSize: 12, fontWeight: 700 }}>
            タイプ A
          </div>
          <span style={{ fontSize: 13, color: "#6b7a8d" }}>場面・立場の設定で「知識を使う」課題</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
          {section.typeA.map(task => (
            <div key={task.no} style={{
              background: "#fff", borderRadius: 12,
              border: `1px solid ${section.borderColor}`,
              overflow: "hidden",
              boxShadow: "0 1px 6px rgba(0,0,0,0.05)"
            }}>
              <div style={{
                background: section.bg, padding: "10px 16px",
                borderBottom: `1.5px solid ${section.borderColor}`,
                display: "flex", alignItems: "center", gap: 10
              }}>
                <span style={{
                  background: section.headerBg, color: "#fff",
                  borderRadius: 6, padding: "2px 10px",
                  fontSize: 12, fontWeight: 700, whiteSpace: "nowrap"
                }}>
                  課題 {task.no}
                </span>
                <span style={{ fontWeight: 700, fontSize: 14, color: section.accent }}>
                  {task.theme}
                </span>
              </div>
              <div style={{ padding: "10px 16px 12px", borderBottom: "1px solid #f0f2f5" }}>
                <div style={{ fontSize: 11, color: "#9aabbf", fontWeight: 700, marginBottom: 4, letterSpacing: "0.05em" }}>
                  ▶ 課題の指示
                </div>
                <div style={{ fontSize: 13.5, color: "#2e3a4a", lineHeight: 1.8 }}>
                  {task.task}
                </div>
              </div>
              <RubricRow task={task} />
            </div>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
          <div style={{ background: "#5a6880", color: "#fff", borderRadius: 6, padding: "3px 12px", fontSize: 12, fontWeight: 700 }}>
            タイプ B
          </div>
          <span style={{ fontSize: 13, color: "#6b7a8d" }}>キーワードを使って概念のつながりを表現する課題</span>
        </div>

        {(() => {
          const b = section.typeB;
          return (
            <div style={{
              background: "#fff", borderRadius: 12,
              border: "1.5px solid #c8d0dc",
              overflow: "hidden",
              boxShadow: "0 1px 6px rgba(0,0,0,0.05)"
            }}>
              <div style={{
                background: "#f1f3f7", padding: "10px 16px",
                borderBottom: "1.5px solid #c8d0dc",
                display: "flex", alignItems: "center", gap: 10
              }}>
                <span style={{
                  background: "#5a6880", color: "#fff",
                  borderRadius: 6, padding: "2px 10px",
                  fontSize: 12, fontWeight: 700
                }}>
                  ✏️ 図解課題
                </span>
                <span style={{ fontWeight: 700, fontSize: 14, color: "#2e3a4a" }}>
                  {b.theme}
                </span>
              </div>
              <div style={{ padding: "12px 16px", borderBottom: "1px solid #f0f2f5" }}>
                <div style={{ fontSize: 11, color: "#9aabbf", fontWeight: 700, marginBottom: 8, letterSpacing: "0.05em" }}>
                  ▶ 使うキーワード（すべて使うこと）
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {b.keywords.map(kw => (
                    <span key={kw} style={{
                      background: section.bg,
                      border: `1.5px solid ${section.borderColor}`,
                      color: section.accent,
                      borderRadius: 20, padding: "3px 12px",
                      fontSize: 13, fontWeight: 700
                    }}>
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ padding: "10px 16px 12px", borderBottom: "1px solid #f0f2f5" }}>
                <div style={{ fontSize: 11, color: "#9aabbf", fontWeight: 700, marginBottom: 4, letterSpacing: "0.05em" }}>
                  ▶ 課題の指示
                </div>
                <div style={{ fontSize: 13.5, color: "#2e3a4a", lineHeight: 1.8 }}>
                  {b.task}
                </div>
              </div>
              <RubricRow task={b} />
            </div>
          );
        })()}

        <div style={{ textAlign: "center", marginTop: 28, fontSize: 12, color: "#b0b8c6", lineHeight: 1.8 }}>
          各課題は単元・学年・生徒の実態に応じてアレンジしてご使用ください
        </div>
      </div>
    </div>
  );
}
