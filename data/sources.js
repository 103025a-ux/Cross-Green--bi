/* CrossGreen BI 資料來源與最後查證日期
 * verified 為 null 代表還沒有逐筆對照官方來源，畫面上請顯示「尚未查證」。
 * checked 列出已經對照過官方來源的國家和日期（成分規則逐國查證時用），畫面上這些國家會顯示查證日期。
 * 每月檢查流程見 docs/資料來源與查證.md
 */
window.CG_SOURCES={
 "updated": "2026-12-26",
 "checkEvery": "每月第一個工作天",
 "items": [
  {
   "type": "rule",
   "id": "ing-none",
   "name": "成分檢查：還沒填成分",
   "source": "",
   "verified": null,
   "by": "",
   "note": "這是提醒你填成分，不是法規，不需要查證"
  },
  {
   "type": "rule",
   "id": "ing-alg",
   "name": "過敏原標示",
   "source": "https://www.caa.go.jp/policies/policy/food_labeling/food_labeling_act/assets/food_labeling_cms201_260401_10.pdf",
   "verified": "2026-11-27",
   "by": "七國各自核對：台灣衛福部、日本消費者廳、韓國法制處、中國 GB 7718-2025 解讀、新加坡 SFA、歐盟法規 1169/2011、美國 FDA",
   "note": "中國的強制標示從 2027 年 3 月 16 日起適用"
  },
  {
   "type": "rule",
   "id": "ing-ok",
   "name": "成分檢查",
   "source": "",
   "verified": null,
   "by": "",
   "note": "這是程式比對成分關鍵字的結果，不是單一法規"
  },
  {
   "type": "rule",
   "id": "ing-0",
   "name": "成分：汞（水銀）",
   "source": "https://minamataconvention.org/en/topics/mercury-cosmetics",
   "verified": null,
   "checked": {"TW": "2026-12-25", "SG": "2026-12-25", "JP": "2026-12-25"},
   "by": "",
   "note": "已核對：水俁公約、台灣（微量殘留 1 ppm）、東協、日本；其他國家待逐條核對"
  },
  {
   "type": "rule",
   "id": "ing-1",
   "name": "成分：鉛",
   "source": "",
   "verified": null,
   "checked": {"TW": "2026-12-25", "SG": "2026-12-25"},
   "by": "",
   "note": "已核對：台灣（微量殘留 10 ppm）、東協；其他國家待逐條核對"
  },
  {
   "type": "rule",
   "id": "ing-2",
   "name": "成分：類固醇",
   "source": "",
   "verified": null,
   "checked": {"SG": "2026-12-25", "JP": "2026-12-25"},
   "by": "",
   "note": "已核對：東協、日本（醫藥品成分、荷爾蒙）；其他國家待逐條核對"
  },
  {
   "type": "rule",
   "id": "ing-3",
   "name": "成分：對苯二酚（氫醌）",
   "source": "",
   "verified": null,
   "checked": {"TW": "2026-12-25", "US": "2026-12-25", "JP": "2026-12-25"},
   "by": "",
   "note": "已核對：台灣（藥品成分）、美國（2020 年起非處方美白產品不准用）、日本（只禁用氫醌單苄醚）；歐盟、東協、韓國、中國待逐條核對"
  },
  {
   "type": "rule",
   "id": "ing-4",
   "name": "成分：塑膠微粒",
   "source": "https://www.ndrc.gov.cn/xxgk/zcfb/tz/202001/t20200119_1219275.html",
   "verified": null,
   "checked": {"CN": "2026-12-25"},
   "by": "",
   "note": "已核對：中國（發改環資〔2020〕80 號）；台灣、美國、韓國、歐盟待逐條核對"
  },
  {
   "type": "rule",
   "id": "ing-5",
   "name": "成分：甲醛／甲醛釋放劑",
   "source": "https://www.mhlw.go.jp/web/t_doc?dataId=81aa1263",
   "verified": null,
   "checked": {"JP": "2026-12-25", "SG": "2026-12-25", "TW": "2026-12-25"},
   "by": "",
   "note": "已核對：日本（化粧品基準別表第 1）、東協（2022 年 3 月 8 日起禁用）、台灣（2025 年起禁用）；韓國、中國、美國待核對"
  },
  {
   "type": "rule",
   "id": "ing-6",
   "name": "成分：異丙基／異丁基防腐劑（Paraben）",
   "source": "https://asean.org/wp-content/uploads/2012/05/Appendix-25-JOS-Parabens-Final.pdf",
   "verified": null,
   "checked": {"SG": "2026-12-25", "TW": "2026-12-25"},
   "by": "",
   "note": "已核對：東協、台灣防腐劑表（只列甲酯、乙酯、丙酯、丁酯）；其他國家待核對"
  },
  {
   "type": "rule",
   "id": "ing-7",
   "name": "成分：對羥基苯甲酸酯類（Paraben）",
   "source": "",
   "verified": null,
   "checked": {"TW": "2026-12-25", "JP": "2026-12-25"},
   "by": "",
   "note": "已核對：台灣防腐劑表、日本（總量 1%）；其他國家待核對"
  },
  {
   "type": "rule",
   "id": "ing-8",
   "name": "成分：三氯沙",
   "source": "",
   "verified": null,
   "checked": {"JP": "2026-12-25"},
   "by": "",
   "note": "已核對：日本（上限 0.1%）；其他國家待逐條核對"
  },
  {
   "type": "rule",
   "id": "ing-9",
   "name": "成分：視黃醇（維他命 A）",
   "source": "",
   "verified": null,
   "by": "",
   "note": "歐盟 2024/996 的濃度數字待核對"
  },
  {
   "type": "rule",
   "id": "ing-10",
   "name": "成分：香料過敏原",
   "source": "https://www.mfds.go.kr/eng/brd/m_75/view.do?seq=13",
   "verified": null,
   "checked": {"KR": "2026-12-25"},
   "by": "",
   "note": "已核對：韓國食藥處（香料過敏原 25 種，門檻 0.001%／0.01%）；其他國家待核對"
  },
  {
   "type": "rule",
   "id": "ing-11",
   "name": "成分：豬來源或酒精成分",
   "source": "",
   "verified": null,
   "by": "",
   "note": "這是清真提醒，不是禁令；比對前會先排除鯨蠟硬脂醇等脂肪醇和苯氧乙醇"
  },
  {
   "type": "rule",
   "id": "ing-12",
   "name": "成分：肉類成分",
   "source": "https://www.maff.go.jp/aqs/tetuzuki/product/post.html",
   "verified": null,
   "checked": {"JP": "2026-12-25", "SG": "2026-12-25"},
   "by": "",
   "note": "已核對：日本動物檢疫所（肉製品郵寄也要檢查證明書）、新加坡（防檢署 2026 年 4 月 10 日新聞稿）；其他國家待核對"
  },
  {
   "type": "rule",
   "id": "ing-13",
   "name": "成分：二氧化鈦（E171）",
   "source": "",
   "verified": null,
   "by": "",
   "note": "成分規則還沒逐條對照各國法規原文；畫面上的來源連結是各國主管機關的成分規定頁或首頁"
  },
  {
   "type": "rule",
   "id": "ing-14",
   "name": "成分：溴酸鉀",
   "source": "https://sfa.gov.sg/docs/default-source/tools-and-resources/list-of-food-additives-permitted-under-food-regulations.pdf",
   "verified": null,
   "checked": {"SG": "2026-12-25", "JP": "2026-12-25", "US": "2026-12-25"},
   "by": "",
   "note": "已核對：新加坡准用添加物清單（沒有溴酸鉀）、日本（限量、成品不能殘留）、美國加州 AB 418（2027 年 1 月 1 日起）；台灣、韓國待核對"
  },
  {
   "type": "rule",
   "id": "ing-15",
   "name": "成分：甜蜜素",
   "source": "https://www.mhlw.go.jp/topics/yunyu/1-4/0305.html",
   "verified": null,
   "checked": {"JP": "2026-12-25", "SG": "2026-12-25"},
   "by": "",
   "note": "已核對：日本厚生勞動省（指定外添加物）、新加坡（准用）；韓國待核對"
  },
  {
   "type": "rule",
   "id": "ing-16",
   "name": "成分：紅色 2 號（莧菜紅）",
   "source": "",
   "verified": null,
   "checked": {"TW": "2026-12-25", "SG": "2026-12-25", "JP": "2026-12-25", "CN": "2026-12-25"},
   "by": "",
   "note": "已核對：台灣（不在 8 種准用色素內）、新加坡、日本、中國（准用）；韓國待核對"
  },
  {
   "type": "rule",
   "id": "ing-17",
   "name": "成分：紅色 3 號（赤蘚紅）",
   "source": "https://www.fda.gov/food/food-ingredients-packaging/fda-encourages-food-manufacturers-accelerate-phasing-out-use-fdc-red-no-3-foods-2027-deadline",
   "verified": null,
   "checked": {"US": "2026-12-25", "SG": "2026-12-25"},
   "by": "",
   "note": "已核對：美國 FDA（2027 年 1 月 15 日起）、加州 AB 418（2027 年 1 月 1 日起）、新加坡（准用）；其他國家待核對"
  },
  {
   "type": "rule",
   "id": "ing-18",
   "name": "成分：偶氮合成色素",
   "source": "",
   "verified": null,
   "by": "",
   "note": "成分規則還沒逐條對照各國法規原文；畫面上的來源連結是各國主管機關的成分規定頁或首頁"
  },
  {
   "type": "rule",
   "id": "ing-19",
   "name": "成分：大麻或罌粟成分",
   "source": "",
   "verified": null,
   "by": "",
   "note": "大麻籽、罌粟籽在部分國家可以當食品，待逐國核對"
  },
  {
   "type": "rule",
   "id": "ing-20",
   "name": "成分：乳製品成分（歐盟複合食品）",
   "source": "",
   "verified": null,
   "by": "",
   "note": "比對前會先排除乳化劑、乳酸、豆乳、椰奶等不是乳製品的字"
  },
  {
   "type": "rule",
   "id": "ing-21",
   "name": "成分：豬來源或酒精成分",
   "source": "",
   "verified": null,
   "by": "",
   "note": "這是清真提醒，不是禁令；比對前會先排除酒石酸"
  },
  {
   "type": "rule",
   "id": "eu-eudr",
   "name": "歐盟零毀林法規（EUDR）",
   "source": "https://eur-lex.europa.eu/eli/reg/2025/2650/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2023/1115、2025/2650、2026/2102",
   "note": "由第一個把商品放上歐盟市場的業者申報；歐盟仍可能再調整"
  },
  {
   "type": "rule",
   "id": "phyto",
   "name": "植物檢疫證明",
   "source": "https://kmweb.moa.gov.tw/knowledgebase.php?id=20838",
   "verified": "2026-12-22",
   "by": "農業部農業知識入口網：輸出檢疫",
   "note": ""
  },
  {
   "type": "rule",
   "id": "hf-claim",
   "name": "保健功效宣稱限制",
   "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0040012",
   "verified": "2026-12-21",
   "by": "七國各自核對：台灣健康食品管理法、日本消費者廳、韓國法制處、中國食品安全法、美國 FDA、歐盟法規 1924/2006、新加坡 SFA",
   "note": ""
  },
  {
   "type": "rule",
   "id": "us-lacey",
   "name": "雷斯法案（Lacey Act）申報",
   "source": "https://www.aphis.usda.gov/plant-imports/lacey-act",
   "verified": "2026-12-19",
   "by": "美國農業部 APHIS 官網",
   "note": "2024 年 12 月起，家具、廚具等第七階段商品也要申報"
  },
  {
   "type": "rule",
   "id": "dg",
   "name": "危險品運輸：易燃液體",
   "source": "https://www.iata.org/contentassets/05e6d8742b0047259bf3a700bc9d42b9/lithium-battery-guidance-document.pdf",
   "verified": "2026-10-26",
   "by": "國際航空運輸協會 IATA：2026 年鋰電池指引；DHL：香水寄送說明",
   "note": ""
  },
  {
   "type": "rule",
   "id": "jp-fiber",
   "name": "家庭用品品質表示法：纖維組成標示",
   "source": "https://www.caa.go.jp/policies/policy/representation/household_goods/faq/faq_02.html",
   "verified": "2026-12-22",
   "by": "日本消費者廳：家庭用品品質表示法 纖維製品問答",
   "note": "用黏膠法做的竹纖維寫「レーヨン」；用機械法直接從竹子取的寫「植物繊維（竹）」"
  },
  {
   "type": "rule",
   "id": "jp-pmd",
   "name": "藥機法：化妝品製造販賣業",
   "source": "https://www.jetro.go.jp/world/qa/04M-010768.html",
   "verified": "2026-12-22",
   "by": "日本貿易振興機構 JETRO：化妝品進口手續",
   "note": "JETRO 頁面最後更新 2025 年 8 月"
  },
  {
   "type": "rule",
   "id": "jp-food",
   "name": "食品衛生法：食品等輸入申報",
   "source": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000144562.html",
   "verified": "2026-12-21",
   "by": "日本厚生勞動省：食品等進口手續（食品衛生法第 27 條）",
   "note": "餐具、容器包裝和嬰幼兒玩具也要申報"
  },
  {
   "type": "rule",
   "id": "jp-pse",
   "name": "電氣用品安全法（PSE）＋電波法（技適）",
   "source": "https://www.meti.go.jp/product_safety/tokuteiyunyu/tokuteiyunyu.html",
   "verified": "2026-12-22",
   "by": "日本經濟產業省：特定輸入事業者制度；總務省：技適標誌問答",
   "note": "特定電氣用品還要通過登錄檢驗機構的檢查"
  },
  {
   "type": "rule",
   "id": "jp-fc",
   "name": "食品衛生法：器具與容器包裝",
   "source": "https://www.caa.go.jp/policies/policy/standards_evaluation/appliance/assets/standards_cms101_260605_04.pdf",
   "verified": "2026-12-21",
   "by": "日本消費者廳：食品、添加物等規格基準（器具及容器包裝）",
   "note": "陶瓷和玻璃的鉛、鎘限量依容量與是否加熱而不同"
  },
  {
   "type": "rule",
   "id": "jp-epr",
   "name": "容器包装リサイクル法（包材回收）",
   "source": "https://www.jcpra.or.jp/law/duty/specified/",
   "verified": "2026-12-22",
   "by": "日本容器包裝回收協會：義務對象",
   "note": "進口商以員工 5 人以下且年營業額 7,000 萬日圓以下為免除門檻"
  },
  {
   "type": "rule",
   "id": "jp-claim",
   "name": "景品表示法：避免誇大綠色用語",
   "source": "https://www.caa.go.jp/policies/policy/representation/fair_labeling/representation_regulation",
   "verified": "2026-12-21",
   "by": "日本消費者廳：景品表示法的標示規範",
   "note": "主管機關可以要求提出合理根據，提不出來就視為不實標示"
  },
  {
   "type": "rule",
   "id": "eu-gpsr",
   "name": "一般產品安全法規（GPSR）：歐盟負責人",
   "source": "https://eur-lex.europa.eu/eli/reg/2023/988/oj",
   "verified": "2026-12-22",
   "by": "歐盟公報：2023/988 第 2、16、19、52 條",
   "note": "食品不適用 GPSR"
  },
  {
   "type": "rule",
   "id": "eu-tex",
   "name": "紡織品標示規則 1007/2011＋REACH",
   "source": "https://eur-lex.europa.eu/eli/reg/2011/1007/oj",
   "verified": "2026-12-22",
   "by": "歐盟公報：1007/2011 第 14–16 條；偶氮染料見 REACH 附件十七第 43 項",
   "note": ""
  },
  {
   "type": "rule",
   "id": "eu-cos",
   "name": "化妝品法規 1223/2009",
   "source": "https://eur-lex.europa.eu/eli/reg/2009/1223/oj",
   "verified": "2026-12-22",
   "by": "歐盟公報：1223/2009 第 4、10、13 條",
   "note": ""
  },
  {
   "type": "rule",
   "id": "eu-food",
   "name": "食品資訊法規 1169/2011",
   "source": "https://eur-lex.europa.eu/eli/reg/2011/1169/oj",
   "verified": "2026-12-22",
   "by": "歐盟公報：1169/2011 第 9、15 條；複合食品見 2022/2292 第 20–22 條",
   "note": ""
  },
  {
   "type": "rule",
   "id": "eu-ce",
   "name": "CE（LVD／EMC 指令）＋WEEE",
   "source": "https://eur-lex.europa.eu/eli/dir/2014/53/oj",
   "verified": "2026-12-22",
   "by": "歐盟公報：2014/53（無線）、2014/35（低電壓）、2014/30（電磁相容）、2012/19（WEEE）第 16–17 條",
   "note": ""
  },
  {
   "type": "rule",
   "id": "mrl",
   "name": "農藥殘留容許量",
   "source": "https://eur-lex.europa.eu/eli/reg/2005/396/oj",
   "verified": "2026-12-25",
   "by": "七國各自核對：台灣農藥殘留容許量標準（115 年 4 月 21 日修正）、日本厚生勞動省ポジティブリスト制度（一律基準 0.01 ppm）、韓國食藥處 PLS（0.01 mg/kg）、中國國家衛健委等公告 2026 年第 2 號與深圳市市場監管局說明（GB 2763-2026：585 種農藥、10,749 項，2026 年 3 月 1 日實施）、新加坡食品局 2020 年通函（第九附表，沒有的採 Codex）、歐盟法規 396/2005（預設 0.01 mg/kg）、美國 40 CFR 180",
   "note": "農業部外銷資訊：外銷農產品要同時符合台灣和輸入國的標準"
  },
  {
   "type": "rule",
   "id": "nut",
   "name": "營養標示",
   "source": "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02011R1169-20250401",
   "verified": "2026-12-26",
   "by": "七國各自核對：台灣衛福部「包裝食品營養標示應遵行事項」（113 年 7 月 1 日生效）和「得免營養標示之包裝食品規定」；日本消費者廳《栄養成分表示のためのガイドライン》第 6 版（令和 8 年 10 月）；韓國法制處生活法令「영양표시제도」和食藥處 2026 年營養標示變更說明；中國國家衛健委 GB 28050-2025 問答（2027 年 3 月 16 日實施）；新加坡衛生促進局營養標示說明（2026 年 9 月 23 日更新）和 Nutri-Grade（2026 年 10 月 3 日更新）；歐盟法規 1169/2011（2025 年 4 月 1 日整合版）第 15、29–34 條和附件 V、XV；美國 21 CFR 101.9（2026 年 4 月 1 日版）",
   "note": "茶葉和咖啡豆在七國都可以免標或不在範圍內；美國小量商品要先送 FDA 通知才能免標"
  },
  {
   "type": "rule",
   "id": "eu-usbc",
   "name": "共用充電器規定（USB-C）",
   "source": "https://eur-lex.europa.eu/eli/dir/2022/2380/oj",
   "verified": "2026-12-25",
   "by": "歐盟指令 (EU) 2022/2380；歐盟執委會 2024 年 12 月 28 日公告（適用產品和日期）",
   "note": "筆電從 2026 年 4 月 28 日起適用"
  },
  {
   "type": "rule",
   "id": "eu-batt",
   "name": "電池法規 2023/1542：生產者註冊",
   "source": "https://eur-lex.europa.eu/eli/reg/2023/1542/oj",
   "verified": "2026-12-25",
   "by": "歐盟法規 (EU) 2023/1542（2025 年 8 月 18 日起全面適用）；德國聯邦環境部 BattDG 說明（stiftung ear 負責生產者註冊）",
   "note": "德國現有註冊要在 2026 年 1 月 15 日前補齊資料（科隆工商會）"
  },
  {
   "type": "rule",
   "id": "eu-fc",
   "name": "食品接觸材料法規 1935/2004",
   "source": "https://eur-lex.europa.eu/eli/reg/2004/1935/oj",
   "verified": "2026-12-22",
   "by": "歐盟公報：1935/2004 第 16 條；陶瓷的鉛鎘聲明見 2005/31/EC",
   "note": ""
  },
  {
   "type": "rule",
   "id": "eu-epr",
   "name": "包裝 EPR 註冊",
   "source": "https://www.verpackungsregister.org/en/knowledge-bases/mail-order-companies-and-online-retailers",
   "verified": "2026-12-22",
   "by": "德國包裝登記處 LUCID：網路賣家說明；歐盟法規 2025/40 第 44、45 條",
   "note": "各國登記要分開辦"
  },
  {
   "type": "rule",
   "id": "eu-claim",
   "name": "反漂綠規定（ECGT 指令）",
   "source": "https://eur-lex.europa.eu/eli/dir/2024/825/oj",
   "verified": "2026-12-22",
   "by": "歐盟公報：指令 2024/825 附件與第 4 條",
   "note": ""
  },
  {
   "type": "rule",
   "id": "us-duty",
   "name": "關稅：小額免稅已取消",
   "source": "https://www.cbp.gov/trade/basic-import-export/e-commerce",
   "verified": "2026-12-19",
   "by": "第三方整理（tariffstool、airliftusa），引用 EO 14324 與 CBP 公告",
   "note": "美國小額免稅自 2025-08-29 暫停，2026-06 延長為無限期"
  },
  {
   "type": "rule",
   "id": "us-tex",
   "name": "紡織纖維標示法（FTC）",
   "source": "https://www.ftc.gov/bamboo-textiles",
   "verified": "2026-12-21",
   "by": "美國聯邦貿易委員會 FTC：竹纖維紡織品與纖維標示指引",
   "note": ""
  },
  {
   "type": "rule",
   "id": "us-mocra",
   "name": "化妝品法規現代化法（MoCRA）",
   "source": "https://www.fda.gov/cosmetics/cosmetics-laws-regulations/modernization-cosmetics-regulation-act-2022-mocra",
   "verified": "2026-12-22",
   "by": "FDA 官網",
   "note": ""
  },
  {
   "type": "rule",
   "id": "us-fda",
   "name": "FDA 食品工廠登錄＋事前通報",
   "source": "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-1/subpart-H",
   "verified": "2026-12-21",
   "by": "美國聯邦法規 21 CFR 1 Subpart H；事前通報見 FDA 官網",
   "note": "登錄免費；每逢雙數年 10 月 1 日到 12 月 31 日要更新"
  },
  {
   "type": "rule",
   "id": "us-fcc",
   "name": "FCC Part 15B（SDoC）",
   "source": "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-A/part-15",
   "verified": "2026-10-26",
   "by": "美國聯邦法規 47 CFR 15.101、15.201",
   "note": "不發射電波的可選 SDoC 或認證；發射電波的要認證"
  },
  {
   "type": "rule",
   "id": "us-fc",
   "name": "FDA 食品接觸＋加州 Prop 65",
   "source": "https://www.p65warnings.ca.gov/business-resources/frequently-asked-questions-businesses",
   "verified": "2026-12-20",
   "by": "加州 Prop 65 企業問答；美國 FDA：食器的鉛",
   "note": ""
  },
  {
   "type": "rule",
   "id": "us-claim",
   "name": "FTC 綠色指南（Green Guides）",
   "source": "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-260/section-260.4",
   "verified": "2026-10-22",
   "by": "美國聯邦法規 16 CFR 260.4",
   "note": "「Eco-friendly: made with recycled materials」這種有清楚限定的說法可以用"
  },
  {
   "type": "rule",
   "id": "kr-pccc",
   "name": "個人通關：收件人個人通關固有符號",
   "source": "https://www.easylaw.go.kr/CSA/template/hwp/csm/1504/2-1-1-9/parsed/content.view.html",
   "verified": "2026-12-17",
   "by": "韓國法制處生活法令：個人通關固有符號",
   "note": "150 美元以下的目錄通關也必須填寫"
  },
  {
   "type": "rule",
   "id": "kr-kc",
   "name": "KC 認證（電波法＋電氣安全）",
   "source": "https://www.jetro.go.jp/world/qa/04A-000A21.html",
   "verified": "2026-12-18",
   "by": "日本貿易振興機構 JETRO：韓國電氣用品安全管理；韓國檢測機構 Element：電波法適合性評估",
   "note": "來源沒有逐項列出充電器，出貨前請確認商品是否列管"
  },
  {
   "type": "rule",
   "id": "kr-cos",
   "name": "化粧品法：責任販賣業者",
   "source": "https://m.easylaw.go.kr/MOB/CsmInfoRetrieve.laf?csmSeq=1301&ccfNo=4&cciNo=1&cnpClsNo=2",
   "verified": "2026-11-18",
   "by": "韓國法制處生活法令：化粧品標示、責任販賣業者遵守事項",
   "note": ""
  },
  {
   "type": "rule",
   "id": "kr-food",
   "name": "進口食品安全管理特別法",
   "source": "https://easylaw.go.kr/CSP/CnpClsMain.laf?popMenu=ov&csmSeq=2034&ccfNo=1&cciNo=1&cnpClsNo=2",
   "verified": "2026-11-18",
   "by": "韓國法制處生活法令：進口食品申報、海外製造廠登錄、食品標示",
   "note": ""
  },
  {
   "type": "rule",
   "id": "kr-tex",
   "name": "電氣用品及生活用品安全管理法",
   "source": "https://kats.go.kr/content.do?cmsid=553",
   "verified": "2026-12-22",
   "by": "韓國國家技術標準院：安全標準遵守制度",
   "note": "這類商品不貼 KC 標誌，只標安全標準規定的事項"
  },
  {
   "type": "rule",
   "id": "kr-fc",
   "name": "器具及容器包裝規格",
   "source": "https://easylaw.go.kr/CSP/CnpClsMain.laf?popMenu=ov&csmSeq=2034&ccfNo=1&cciNo=1&cnpClsNo=2",
   "verified": "2026-11-18",
   "by": "韓國法制處生活法令：進口申報與器具標示；食藥處檢驗指示",
   "note": "鉛、鎘的限量數字依材質不同，請以檢驗機構為準"
  },
  {
   "type": "rule",
   "id": "kr-epr",
   "name": "資源回收法：包裝標示",
   "source": "https://www.easylaw.go.kr/CSA/template/hwp/csm/1452/1-2-1-19/parsed/content.view.html",
   "verified": "2026-12-21",
   "by": "韓國法制處生活法令：包裝限制；環境部 2020 年公告：分類回收標示",
   "note": "化妝品包裝空間上限 10–15%，加工食品 15%，最多兩層"
  },
  {
   "type": "rule",
   "id": "kr-claim",
   "name": "環境性表示・廣告管理制度",
   "source": "https://www.bkl.co.kr/law/insight/newsletter/6879",
   "verified": "2026-12-22",
   "by": "韓國法律事務所 BKL：2026 年 11 月環境性標示與廣告指引整理",
   "note": ""
  },
  {
   "type": "rule",
   "id": "cn-cbec",
   "name": "跨境電商零售進口：正面清單與稅額",
   "source": "https://fgk.chinatax.gov.cn/zcfgk/c102416/c5203746/content.html",
   "verified": "2026-12-21",
   "by": "中國財政部等：財關稅〔2016〕18 號；限額依 2018 年 12 月調整通知（gov.cn）",
   "note": "只剩一件商品且超過單次限額、未超過年度限額時，仍可走跨境電商，但全額課稅"
  },
  {
   "type": "rule",
   "id": "cn-ccc",
   "name": "CCC 強制性產品認證",
   "source": "https://tuv.com/ae-en/market-access-services/regulations-and-standards/china-2026-version-ccc-implementation-rules-for-power-bank-lithium-ion-cells-and-20394",
   "verified": "2026-12-22",
   "by": "檢驗機構 TÜV：中國 2026 年版行動電源、鋰電池 CCC 規則",
   "note": "只核對了行動電源和鋰電池，其他電子產品請查 CCC 目錄"
  },
  {
   "type": "rule",
   "id": "cn-cos",
   "name": "化妝品監督管理條例（NMPA）",
   "source": "https://www.gov.cn/zhengce/zhengceku/2018-12/31/content_5447414.htm",
   "verified": "2026-11-14",
   "by": "中國海關總署公告 2018 年第 194 號；化妝品監督管理條例第 17、23 條",
   "note": ""
  },
  {
   "type": "rule",
   "id": "cn-food",
   "name": "進口食品：境外生產企業註冊＋中文標籤",
   "source": "https://www.gov.cn/gongbao/2025/issue_12426/202511/content_7049741.html",
   "verified": "2026-12-21",
   "by": "中國海關總署令第 280 號；食品安全法第 97 條；GB 7718",
   "note": "新版標籤標準 GB 7718-2025 從 2027 年 3 月 16 日起適用"
  },
  {
   "type": "rule",
   "id": "cn-tex",
   "name": "GB 18401 紡織品基本安全技術規範",
   "source": "https://ticmall.sgs.com/en/service_details/sl-gb-18401-national-general-safety-technical-code-for-textile-products",
   "verified": "2026-12-02",
   "by": "檢驗機構 SGS：GB 18401 說明",
   "note": ""
  },
  {
   "type": "rule",
   "id": "cn-fc",
   "name": "GB 4806 食品接觸材料標準",
   "source": "https://codeofchina.com/standard/GB4806.4-2016.html",
   "verified": "2026-12-22",
   "by": "第三方標準網站：GB 4806.4 陶瓷制品",
   "note": "只核對了陶瓷的鉛、鎘限量，塑膠製品適用其他分項標準"
  },
  {
   "type": "rule",
   "id": "cn-claim",
   "name": "廣告法：禁用絕對化用語",
   "source": "https://www.gov.cn/guoqing/2021-10/29/content_5647620.htm",
   "verified": "2026-12-22",
   "by": "中國政府網：廣告法第 9、28、57 條",
   "note": ""
  },
  {
   "type": "rule",
   "id": "tw-label",
   "name": "商品標示法：中文標示",
   "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0080011",
   "verified": "2026-12-22",
   "by": "全國法規資料庫：商品標示法第 6、11 條",
   "note": "原本的連結指到別的法規，已改正"
  },
  {
   "type": "rule",
   "id": "tw-tex",
   "name": "紡織品標示基準",
   "source": "https://law.moea.gov.tw/LawContent.aspx?id=GL000482",
   "verified": "2026-12-21",
   "by": "經濟部：服飾標示基準、織品標示基準（2023 年 5 月 18 日施行）",
   "note": "毛巾、寢具等適用織品標示基準：https://law.moea.gov.tw/LawContent.aspx?id=GL000486"
  },
  {
   "type": "rule",
   "id": "tw-cos",
   "name": "化粧品衛生安全管理法：產品登錄＋PIF",
   "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0030013",
   "verified": "2026-12-22",
   "by": "全國法規資料庫：化粧品衛生安全管理法第 4、7、8、10 條",
   "note": "登錄、PIF 與優良製造準則依主管機關公告的種類和規模適用"
  },
  {
   "type": "rule",
   "id": "tw-food",
   "name": "食品安全衛生管理法：標示與業者登錄",
   "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0040001",
   "verified": "2026-12-22",
   "by": "全國法規資料庫：食品安全衛生管理法第 8、22 條；衛福部過敏原標示規定",
   "note": "登錄依公告的類別和規模適用"
  },
  {
   "type": "rule",
   "id": "tw-bsmi",
   "name": "BSMI 商品檢驗",
   "source": "https://www.bsmi.gov.tw/wSite/public/Data/f1480570439326.pdf",
   "verified": "2026-12-22",
   "by": "標準檢驗局：電源供應器與 3C 電池充電器檢驗規定",
   "note": "文件是 2016 年公告，最新品目請到標準檢驗局網站查詢"
  },
  {
   "type": "rule",
   "id": "tw-ncc",
   "name": "NCC 低功率射頻器材審驗",
   "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=K0060137",
   "verified": "2026-12-22",
   "by": "全國法規資料庫：電信管制射頻器材審驗管理辦法第 5、18、19 條",
   "note": "符合性聲明只適用主管機關公告的項目"
  },
  {
   "type": "rule",
   "id": "tw-fc",
   "name": "食品器具容器包裝衛生標準",
   "source": "https://www.fda.gov.tw/tc/includes/GetFile.ashx?id=f636995812243874164",
   "verified": "2026-11-12",
   "by": "食藥署：食品器具標示問答；衛福部：陶瓷器具安全管理",
   "note": ""
  },
  {
   "type": "rule",
   "id": "tw-bat",
   "name": "廢電池回收責任",
   "source": "https://oaout.moenv.gov.tw/Law/LawContent.aspx?id=GL007123",
   "verified": "2026-12-22",
   "by": "環境部：應負回收清除處理責任之業者範圍（2025 年 7 月修正）",
   "note": "年度應繳費用 100 元以下免登記"
  },
  {
   "type": "rule",
   "id": "tw-epr",
   "name": "資源回收（容器責任業者）",
   "source": "https://oaout.moenv.gov.tw/Law/LawContent.aspx?id=GL007123",
   "verified": "2026-12-22",
   "by": "環境部：應負回收清除處理責任之業者範圍（2025 年 7 月修正）",
   "note": "年度應繳費用 100 元以下免登記"
  },
  {
   "type": "rule",
   "id": "tw-claim",
   "name": "公平交易法：不實廣告",
   "source": "https://www.ftc.gov.tw/upload/promo/5-1140815.pdf",
   "verified": "2026-12-21",
   "by": "公平交易委員會：不實廣告規範與案例（公平交易法第 21、42 條）",
   "note": "條文沒有特別列出環保宣稱，是依不實廣告的一般規定判斷"
  },
  {
   "type": "rule",
   "id": "sg-gst",
   "name": "進口商品服務稅（GST 9%）",
   "source": "https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/gst-and-digital-economy/overseas-businesses",
   "verified": "2026-12-22",
   "by": "新加坡稅務局 IRAS：境外業者註冊；低價進口商品 GST",
   "note": "GST 9% 由 IRAS 的計算範例核對"
  },
  {
   "type": "rule",
   "id": "sg-cos",
   "name": "HSA 化妝品通報",
   "source": "https://www.hsa.gov.sg/cosmetic-products/notification/submit",
   "verified": "2026-12-22",
   "by": "新加坡衛生科學局 HSA：化妝品通報",
   "note": "通報費每項 S$13–28"
  },
  {
   "type": "rule",
   "id": "sg-food",
   "name": "SFA 食品進口執照與許可證",
   "source": "https://www.sfa.gov.sg/food-import-export/commercial-imports/what-you-need-to-know-for-import-of-food",
   "verified": "2026-12-22",
   "by": "新加坡食品局 SFA：食品商業進口須知",
   "note": ""
  },
  {
   "type": "rule",
   "id": "sg-imda",
   "name": "IMDA 無線設備註冊",
   "source": "https://www.imda.gov.sg/-/media/imda/files/regulations-and-licensing/regulations/frameworks-and-policies/dealer-and-equipment-registration/equipment-registration-framework/eqrguide-june2024.pdf",
   "verified": "2026-12-22",
   "by": "新加坡 IMDA：設備註冊指南（2024 年 6 月）",
   "note": "指南沒有提到無線充電，出貨前請向 IMDA 確認"
  },
  {
   "type": "rule",
   "id": "sg-claim",
   "name": "消費者保護（公平交易）法",
   "source": "https://www.ccs.gov.sg/consumer-protection/legislation-and-guidelines/guide-on-quality-related-claims/",
   "verified": "2026-12-22",
   "by": "新加坡競爭與消費者委員會：商品品質宣稱指南（2025 年 10 月）",
   "note": ""
  },
  {
   "type": "rule",
   "id": "eu-cosclaim",
   "name": "化妝品宣稱規範（歐盟）",
   "source": "https://eur-lex.europa.eu/eli/reg/2013/655/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：655/2013；防曬標示見建議 2006/647/EC",
   "note": ""
  },
  {
   "type": "rule",
   "id": "eu-uhf",
   "name": "歐盟處理費：每項 2 歐元",
   "source": "https://eur-lex.europa.eu/eli/reg/2026/2152/oj/eng",
   "verified": "2026-12-26",
   "by": "歐盟公報：授權規則 2026/2152 第 1、2 條；愛爾蘭稅務局說明（和 3 歐元關稅分開、不限金額、退貨不退費）",
   "note": "2026-11-01 起；每項是指同一種商品，不是每一件。計算時沒有對處理費再加增值稅"
  },
  {
   "type": "rule",
   "id": "eu-duty",
   "name": "關稅：小額包裹每項 3 歐元",
   "source": "https://eur-lex.europa.eu/eli/reg/2026/382/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：理事會規則 2026/382 第 1、2 條",
   "note": "每項是指同一種商品，不是每一件；IOSS 或郵政以外的包裹照一般稅率"
  },
  {
   "type": "rule",
   "id": "tw-spcos",
   "name": "特定用途化粧品：查驗登記",
   "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0030013",
   "verified": "2026-12-22",
   "by": "全國法規資料庫：化粧品衛生安全管理法第 5 條",
   "note": "核准並取得許可證後才能製造或輸入"
  },
  {
   "type": "rule",
   "id": "jp-quasi",
   "name": "醫藥部外品承認",
   "source": "https://www.jcia.org/user/common/download/business/advertising/JCIA20200615_ADguide.pdf",
   "verified": "2026-12-22",
   "by": "日本化粧品工業連合會：化粧品適正廣告指引；厚生勞動省：化粧品功效範圍",
   "note": "核對的是 2020 年版指引"
  },
  {
   "type": "rule",
   "id": "kr-func",
   "name": "機能性化粧品（기능성화장품）",
   "source": "https://easylaw.go.kr/CSP/CnpClsMain.laf?popMenu=ov&csmSeq=1301&ccfNo=3&cciNo=3&cnpClsNo=1",
   "verified": "2026-11-18",
   "by": "韓國法制處生活法令：機能性化粧品審查與報告",
   "note": "已公告的品項只要提交報告，不用審查"
  },
  {
   "type": "rule",
   "id": "cn-spcos",
   "name": "特殊化妝品註冊",
   "source": "https://www.gov.cn/gongbao/content/2020/content_5525087.htm?eqid=9da476960004480b00000004646315a0",
   "verified": "2026-11-14",
   "by": "中國政府網：化妝品監督管理條例第 16、17、23 條",
   "note": ""
  },
  {
   "type": "rule",
   "id": "us-otc",
   "name": "防曬產品屬 OTC 藥品",
   "source": "https://www.fda.gov/media/122882/download",
   "verified": "2026-12-13",
   "by": "美國 FDA：防曬產品規範分析文件；OTC 藥品進口說明",
   "note": ""
  },
  {
   "type": "rule",
   "id": "sg-cosclaim",
   "name": "化妝品功效宣稱（新加坡）",
   "source": "https://www.hsa.gov.sg/cosmetic-products/overview/",
   "verified": "2026-12-22",
   "by": "新加坡衛生科學局 HSA：化妝品規範總覽",
   "note": ""
  },
  {
   "type": "rule",
   "id": "dg-ok",
   "name": "禁運品檢查（一般商品）",
   "source": "",
   "verified": null,
   "by": "",
   "note": "這是程式依商品類別判斷的結果，不是單一法規"
  },
  {
   "type": "rule",
   "id": "eu-nickel",
   "name": "REACH 鎳釋出量限制（飾品）",
   "source": "https://webgate.ec.europa.eu/reqs2/public/v2/requirement/auxi/eu/32006R1907_cherest_annex_17_nickel_27.pdf",
   "verified": "2026-12-22",
   "by": "歐盟執委會公開的 REACH 附件 XVII 第 27 項",
   "note": ""
  },
  {
   "type": "tariff",
   "id": "6109.10|JP",
   "name": "棉質 T 恤（針織）（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_61.htm",
   "verified": "2026-12-22",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "印花或色織 10.9%；素色 7.4%"
  },
  {
   "type": "tariff",
   "id": "6109.10|KR",
   "name": "棉質 T 恤（針織）（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=6109101000",
   "verified": "2026-12-22",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "基本稅率 13%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "6109.10|CN",
   "name": "棉質 T 恤（針織）（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/6109100000",
   "verified": "2026-12-13",
   "by": "第三方稅則資料庫 htshub（2026-01-18 版最惠國稅率）",
   "note": "官方稅則 PDF 這次打不開，出貨前請再查"
  },
  {
   "type": "tariff",
   "id": "6109.10|SG",
   "name": "棉質 T 恤（針織）（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "6109.10|EU",
   "name": "棉質 T 恤（針織）（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "協定稅率 12%"
  },
  {
   "type": "tariff",
   "id": "6109.10|US",
   "name": "棉質 T 恤（針織）（US）",
   "source": "https://hts.usitc.gov/search?query=6109.10",
   "verified": "2026-12-22",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "6110.20|JP",
   "name": "棉質毛衣、帽 T（針織）（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_61.htm",
   "verified": "2026-12-22",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "帽 T 與有刺繡、蕾絲或提花的 10.9%；其他棉針織衫 9.1%"
  },
  {
   "type": "tariff",
   "id": "6110.20|KR",
   "name": "棉質毛衣、帽 T（針織）（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=6110200000",
   "verified": "2026-12-22",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "基本稅率 13%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "6110.20|CN",
   "name": "棉質毛衣、帽 T（針織）（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/6110200090",
   "verified": "2026-12-10",
   "by": "第三方稅則資料庫 htshub（2026-01-18 版最惠國稅率）",
   "note": "官方稅則 PDF 這次打不開，出貨前請再查"
  },
  {
   "type": "tariff",
   "id": "6110.20|SG",
   "name": "棉質毛衣、帽 T（針織）（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "6110.20|EU",
   "name": "棉質毛衣、帽 T（針織）（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "協定稅率 12%"
  },
  {
   "type": "tariff",
   "id": "6110.20|US",
   "name": "棉質毛衣、帽 T（針織）（US）",
   "source": "https://hts.usitc.gov/search?query=6110.20",
   "verified": "2026-10-26",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "含亞麻 36% 以上為 5%；台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "6302.60|JP",
   "name": "棉質毛巾、浴巾（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_63.htm",
   "verified": "2026-12-21",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "WTO 協定稅率 7.4%"
  },
  {
   "type": "tariff",
   "id": "6302.60|KR",
   "name": "棉質毛巾、浴巾（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=6302600000",
   "verified": "2026-12-19",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "基本稅率 13%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "6302.60|CN",
   "name": "棉質毛巾、浴巾（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/6302601090",
   "verified": "2026-11-04",
   "by": "第三方稅則資料庫 htshub（2026-01-18 版最惠國稅率）",
   "note": "官方稅則 PDF 這次打不開，出貨前請再查"
  },
  {
   "type": "tariff",
   "id": "6302.60|SG",
   "name": "棉質毛巾、浴巾（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "6302.60|EU",
   "name": "棉質毛巾、浴巾（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "協定稅率 12%"
  },
  {
   "type": "tariff",
   "id": "6302.60|US",
   "name": "棉質毛巾、浴巾（US）",
   "source": "https://hts.usitc.gov/search?query=6302.60",
   "verified": "2026-10-23",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "4202.92|JP",
   "name": "布製提袋、包袋（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_42.htm",
   "verified": "2026-12-22",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "WTO 協定稅率 8%"
  },
  {
   "type": "tariff",
   "id": "4202.92|KR",
   "name": "布製提袋、包袋（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=4202922000",
   "verified": "2026-12-21",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "基本稅率 8%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "4202.92|CN",
   "name": "布製提袋、包袋（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/4202920000",
   "verified": "2026-12-21",
   "by": "第三方稅則資料庫 htshub（2026-01-18 版最惠國稅率）",
   "note": "官方稅則 PDF 這次打不開，出貨前請再查"
  },
  {
   "type": "tariff",
   "id": "4202.92|SG",
   "name": "布製提袋、包袋（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "4202.92|EU",
   "name": "布製提袋、包袋（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "布面 2.7%；塑膠布面 9.7%"
  },
  {
   "type": "tariff",
   "id": "4202.92|US",
   "name": "布製提袋、包袋（US）",
   "source": "https://hts.usitc.gov/search?query=4202.92",
   "verified": "2026-12-22",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "人造纖維布面 17.6%；棉布面 6.3%；台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "3304.99|JP",
   "name": "保養品（乳液、精華、面膜）（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_33.htm",
   "verified": "2026-12-21",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "WTO 協定稅率免稅"
  },
  {
   "type": "tariff",
   "id": "3304.99|KR",
   "name": "保養品（乳液、精華、面膜）（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=3304991000",
   "verified": "2026-12-21",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "WTO 協定稅率 6.5%，低於基本稅率 8%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "3304.99|CN",
   "name": "保養品（乳液、精華、面膜）（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/3304990049",
   "verified": "2026-10-25",
   "by": "第三方稅則資料庫 htshub（2026-01-18 版最惠國稅率）",
   "note": "每件 15 元人民幣以上另有 15% 消費稅；官方稅則 PDF 這次打不開，出貨前請再查"
  },
  {
   "type": "tariff",
   "id": "3304.99|SG",
   "name": "保養品（乳液、精華、面膜）（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "3304.99|EU",
   "name": "保養品（乳液、精華、面膜）（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "免稅"
  },
  {
   "type": "tariff",
   "id": "3304.99|US",
   "name": "保養品（乳液、精華、面膜）（US）",
   "source": "https://hts.usitc.gov/search?query=3304.99",
   "verified": "2026-12-22",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "3305.10|JP",
   "name": "洗髮精（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_33.htm",
   "verified": "2026-12-21",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "WTO 協定稅率免稅"
  },
  {
   "type": "tariff",
   "id": "3305.10|KR",
   "name": "洗髮精（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=3305100000",
   "verified": "2026-12-15",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "基本稅率 5%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "3305.10|CN",
   "name": "洗髮精（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/3305100090",
   "verified": "2026-11-23",
   "by": "第三方稅則資料庫 htshub（2026-01-18 版最惠國稅率）",
   "note": "官方稅則 PDF 這次打不開，出貨前請再查"
  },
  {
   "type": "tariff",
   "id": "3305.10|SG",
   "name": "洗髮精（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "3305.10|EU",
   "name": "洗髮精（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "免稅"
  },
  {
   "type": "tariff",
   "id": "3305.10|US",
   "name": "洗髮精（US）",
   "source": "https://hts.usitc.gov/search?query=3305.10",
   "verified": "2026-12-22",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "3401.11|JP",
   "name": "香皂、手工皂（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_34.htm",
   "verified": "2026-12-22",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "WTO 協定稅率免稅"
  },
  {
   "type": "tariff",
   "id": "3401.11|KR",
   "name": "香皂、手工皂（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=3401111000",
   "verified": "2026-12-05",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "WTO 協定稅率 6.5%，低於基本稅率 8%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "3401.11|CN",
   "name": "香皂、手工皂（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/3401110090",
   "verified": "2026-11-12",
   "by": "第三方稅則資料庫 htshub（2026-01-18 版最惠國稅率）",
   "note": "官方稅則 PDF 這次打不開，出貨前請再查"
  },
  {
   "type": "tariff",
   "id": "3401.11|SG",
   "name": "香皂、手工皂（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "3401.11|EU",
   "name": "香皂、手工皂（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "免稅"
  },
  {
   "type": "tariff",
   "id": "3401.11|US",
   "name": "香皂、手工皂（US）",
   "source": "https://hts.usitc.gov/search?query=3401.11",
   "verified": "2026-12-22",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "0902.30|JP",
   "name": "烏龍茶、紅茶（小包裝 3 公斤以下）（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_09.htm",
   "verified": "2026-12-19",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "烏龍茶 17%；紅茶 12%（WTO 協定稅率）"
  },
  {
   "type": "tariff",
   "id": "0902.30|KR",
   "name": "烏龍茶、紅茶（小包裝 3 公斤以下）（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=0902300000",
   "verified": "2026-12-21",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "基本稅率 40%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "0902.30|CN",
   "name": "烏龍茶、紅茶（小包裝 3 公斤以下）（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/0902301000",
   "verified": "2026-12-22",
   "by": "第三方稅則資料庫 htshub（2026-01-18 版最惠國稅率）",
   "note": "烏龍茶；官方稅則 PDF 這次打不開，出貨前請再查"
  },
  {
   "type": "tariff",
   "id": "0902.30|SG",
   "name": "烏龍茶、紅茶（小包裝 3 公斤以下）（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "0902.30|EU",
   "name": "烏龍茶、紅茶（小包裝 3 公斤以下）（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "免稅"
  },
  {
   "type": "tariff",
   "id": "0902.30|US",
   "name": "烏龍茶、紅茶（小包裝 3 公斤以下）（US）",
   "source": "https://hts.usitc.gov/search?query=0902.30",
   "verified": "2026-10-26",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "0902.10|JP",
   "name": "綠茶（小包裝 3 公斤以下）（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_09.htm",
   "verified": "2026-12-19",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "WTO 協定稅率"
  },
  {
   "type": "tariff",
   "id": "0902.10|KR",
   "name": "綠茶（小包裝 3 公斤以下）（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=0902100000",
   "verified": "2026-12-18",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "配額外 513.6%；有配額推薦為 40%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "0902.10|CN",
   "name": "綠茶（小包裝 3 公斤以下）（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/0902109000",
   "verified": "2026-12-22",
   "by": "第三方稅則查詢網站 HTSHub（2026 年稅則）",
   "note": "海關官方網站無法開啟，以第三方資料核對"
  },
  {
   "type": "tariff",
   "id": "0902.10|SG",
   "name": "綠茶（小包裝 3 公斤以下）（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "0902.10|EU",
   "name": "綠茶（小包裝 3 公斤以下）（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "綠茶 3.2%"
  },
  {
   "type": "tariff",
   "id": "0902.10|US",
   "name": "綠茶（小包裝 3 公斤以下）（US）",
   "source": "https://hts.usitc.gov/search?query=0902.10",
   "verified": "2026-10-25",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "調味綠茶為 6.4%；台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "0901.21|JP",
   "name": "烘焙咖啡豆（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_09.htm",
   "verified": "2026-12-19",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "WTO 協定稅率"
  },
  {
   "type": "tariff",
   "id": "0901.21|KR",
   "name": "烘焙咖啡豆（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=0901210000",
   "verified": "2026-12-21",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "基本稅率 8%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "0901.21|CN",
   "name": "烘焙咖啡豆（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/0901210000",
   "verified": "2026-12-17",
   "by": "第三方稅則資料庫 htshub（2026-01-18 版最惠國稅率）",
   "note": "官方稅則 PDF 這次打不開，出貨前請再查"
  },
  {
   "type": "tariff",
   "id": "0901.21|SG",
   "name": "烘焙咖啡豆（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "0901.21|EU",
   "name": "烘焙咖啡豆（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "未去咖啡因 7.5%"
  },
  {
   "type": "tariff",
   "id": "0901.21|US",
   "name": "烘焙咖啡豆（US）",
   "source": "https://hts.usitc.gov/search?query=0901.21",
   "verified": "2026-12-22",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "1704.90|JP",
   "name": "糖果、牛軋糖（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_17.htm",
   "verified": "2026-12-19",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "WTO 協定稅率"
  },
  {
   "type": "tariff",
   "id": "1704.90|KR",
   "name": "糖果、牛軋糖（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=1704902090",
   "verified": "2026-12-22",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "基本稅率 8%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "1704.90|CN",
   "name": "糖果、牛軋糖（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/1704900000",
   "verified": "2026-11-15",
   "by": "第三方稅則資料庫 htshub（2026-01-18 版最惠國稅率）",
   "note": "官方稅則 PDF 這次打不開，出貨前請再查"
  },
  {
   "type": "tariff",
   "id": "1704.90|SG",
   "name": "糖果、牛軋糖（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "1704.90|EU",
   "name": "糖果、牛軋糖（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "9% 是基本部分，另加農業成分稅（看含糖、乳脂和澱粉量），上限約 18.7% 再加糖附加稅"
  },
  {
   "type": "tariff",
   "id": "1704.90|US",
   "name": "糖果、牛軋糖（US）",
   "source": "https://hts.usitc.gov/search?query=1704.90",
   "verified": "2026-10-23",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "零售糖果 1704.90.35；含高比例乳製品或糖的項目另計；台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "1905.90|JP",
   "name": "糕餅、鳳梨酥、餅乾（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_19.htm",
   "verified": "2026-12-22",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "鳳梨酥、蛋糕等加糖糕餅 25.5%；加糖餅乾 15%；仙貝、米果 34%；不加糖的稅率較低"
  },
  {
   "type": "tariff",
   "id": "1905.90|KR",
   "name": "糕餅、鳳梨酥、餅乾（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=1905901090",
   "verified": "2026-12-21",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "糕點 8%；餅乾 5%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "1905.90|CN",
   "name": "糕餅、鳳梨酥、餅乾（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/1905900000",
   "verified": "2026-12-01",
   "by": "第三方稅則資料庫 htshub（2026-01-18 版最惠國稅率）",
   "note": "官方稅則 PDF 這次打不開，出貨前請再查"
  },
  {
   "type": "tariff",
   "id": "1905.90|SG",
   "name": "糕餅、鳳梨酥、餅乾（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "1905.90|EU",
   "name": "糕餅、鳳梨酥、餅乾（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "9% 是基本部分，另加農業成分稅（看含糖、乳脂和澱粉量），上限約 20.7–24.2% 再加附加稅"
  },
  {
   "type": "tariff",
   "id": "1905.90|US",
   "name": "糕餅、鳳梨酥、餅乾（US）",
   "source": "https://hts.usitc.gov/search?query=1905.90",
   "verified": "2026-12-22",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "麵包、糕點、餅乾（1905.90.10）免稅；其他為 4.5%；台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "2106.90|JP",
   "name": "保健食品、調製食品（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_21.htm",
   "verified": "2026-12-22",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "不加糖 15%；加糖 23.8%；以維生素為主的營養補充品 12.5%；含米麥超過 30% 或乳成分高的另計"
  },
  {
   "type": "tariff",
   "id": "2106.90|KR",
   "name": "保健食品、調製食品（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=2106909099",
   "verified": "2026-12-21",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "基本稅率 8%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "2106.90|CN",
   "name": "保健食品、調製食品（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/2106909090",
   "verified": "2026-11-29",
   "by": "第三方稅則查詢網站 HTSHub（2026 年稅則）",
   "note": "海關官方網站無法開啟，以第三方資料核對"
  },
  {
   "type": "tariff",
   "id": "2106.90|SG",
   "name": "保健食品、調製食品（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "2106.90|EU",
   "name": "保健食品、調製食品（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "幾乎不含糖、澱粉、乳脂的 12.8%；其他為 9% 加農業成分稅"
  },
  {
   "type": "tariff",
   "id": "2106.90|US",
   "name": "保健食品、調製食品（US）",
   "source": "https://hts.usitc.gov/search?query=2106.90",
   "verified": "2026-12-22",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "2106.90.99 其他調製食品；台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "2103.90|JP",
   "name": "醬料、調味料（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_21.htm",
   "verified": "2026-12-22",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "醬料 7.2%；調味粉等其他調味品 10.5%；美乃滋 12.8%"
  },
  {
   "type": "tariff",
   "id": "2103.90|KR",
   "name": "醬料、調味料（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=2103909090",
   "verified": "2026-12-18",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "基本稅率 8%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "2103.90|CN",
   "name": "醬料、調味料（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/2103909000",
   "verified": "2026-12-22",
   "by": "第三方稅則資料庫 htshub（2026-01-18 版最惠國稅率）",
   "note": "其他調味品；官方稅則 PDF 這次打不開，出貨前請再查"
  },
  {
   "type": "tariff",
   "id": "2103.90|SG",
   "name": "醬料、調味料（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "2103.90|EU",
   "name": "醬料、調味料（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "其他醬料與調味料 7.7%"
  },
  {
   "type": "tariff",
   "id": "2103.90|US",
   "name": "醬料、調味料（US）",
   "source": "https://hts.usitc.gov/search?query=2103.90",
   "verified": "2026-10-23",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "2103.90.90；魚露免稅；台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "6912.00|JP",
   "name": "陶瓷餐具、杯子（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_69.htm",
   "verified": "2026-12-22",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "WTO 協定稅率 2.3%"
  },
  {
   "type": "tariff",
   "id": "6912.00|KR",
   "name": "陶瓷餐具、杯子（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=6912001010",
   "verified": "2026-12-20",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "基本稅率 8%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "6912.00|CN",
   "name": "陶瓷餐具、杯子（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/6912001000",
   "verified": "2026-10-02",
   "by": "第三方稅則查詢網站 HTSHub（2026 年稅則）",
   "note": "海關官方網站無法開啟，以第三方資料核對"
  },
  {
   "type": "tariff",
   "id": "6912.00|SG",
   "name": "陶瓷餐具、杯子（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "6912.00|EU",
   "name": "陶瓷餐具、杯子（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "陶器依材質 5–9%；瓷器屬 6911.10，為 12%"
  },
  {
   "type": "tariff",
   "id": "6912.00|US",
   "name": "陶瓷餐具、杯子（US）",
   "source": "https://hts.usitc.gov/search?query=6912.00",
   "verified": "2026-12-22",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "馬克杯 10%；其他餐具依價位 4.5–9.8%；旅館餐廳用 28%；台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "4602.11|JP",
   "name": "竹編製品（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_46.htm",
   "verified": "2026-12-17",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "竹籃等竹編品 7.9%；竹扇 3.4%"
  },
  {
   "type": "tariff",
   "id": "4602.11|KR",
   "name": "竹編製品（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=4602119000",
   "verified": "2026-12-22",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "基本稅率 8%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "4602.11|CN",
   "name": "竹編製品（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/4602110000",
   "verified": "2026-12-22",
   "by": "第三方稅則查詢網站 HTSHub（2026 年稅則）",
   "note": "海關官方網站無法開啟，以第三方資料核對；該頁另列 2026 年暫定稅率 0%，出貨前請向報關行確認"
  },
  {
   "type": "tariff",
   "id": "4602.11|SG",
   "name": "竹編製品（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "4602.11|EU",
   "name": "竹編製品（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "協定稅率 3.7%"
  },
  {
   "type": "tariff",
   "id": "4602.11|US",
   "name": "竹編製品（US）",
   "source": "https://hts.usitc.gov/search?query=4602.11",
   "verified": "2026-10-20",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "竹製編結品其他類；竹籃 10%、藤柳編免稅；台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "4419.90|JP",
   "name": "木製餐具、廚具（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_44.htm",
   "verified": "2026-12-22",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "WTO 協定稅率 2.7%；免洗筷 4.7%"
  },
  {
   "type": "tariff",
   "id": "4419.90|KR",
   "name": "木製餐具、廚具（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=4419909000",
   "verified": "2026-12-16",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "基本稅率 8%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "4419.90|CN",
   "name": "木製餐具、廚具（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/4419909090",
   "verified": "2026-12-22",
   "by": "第三方稅則查詢網站 HTSHub（2026 年稅則）",
   "note": "海關官方網站無法開啟，以第三方資料核對"
  },
  {
   "type": "tariff",
   "id": "4419.90|SG",
   "name": "木製餐具、廚具（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "4419.90|EU",
   "name": "木製餐具、廚具（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "免稅"
  },
  {
   "type": "tariff",
   "id": "4419.90|US",
   "name": "木製餐具、廚具（US）",
   "source": "https://hts.usitc.gov/search?query=4419.90",
   "verified": "2026-10-26",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "叉匙為 5.3%；台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "3924.10|JP",
   "name": "塑膠餐具、廚房用品（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_39.htm",
   "verified": "2026-12-22",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "WTO 協定稅率 3.9%"
  },
  {
   "type": "tariff",
   "id": "3924.10|KR",
   "name": "塑膠餐具、廚房用品（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=3924100000",
   "verified": "2026-12-21",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "WTO 協定稅率 6.5%，低於基本稅率 8%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "3924.10|CN",
   "name": "塑膠餐具、廚房用品（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/3924100000",
   "verified": "2026-11-23",
   "by": "第三方稅則資料庫 htshub（2026-01-18 版最惠國稅率）",
   "note": "官方稅則 PDF 這次打不開，出貨前請再查"
  },
  {
   "type": "tariff",
   "id": "3924.10|SG",
   "name": "塑膠餐具、廚房用品（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "3924.10|EU",
   "name": "塑膠餐具、廚房用品（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "協定稅率 6.5%"
  },
  {
   "type": "tariff",
   "id": "3924.10|US",
   "name": "塑膠餐具、廚房用品（US）",
   "source": "https://hts.usitc.gov/search?query=3924.10",
   "verified": "2026-10-26",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "盤、杯、碗為 6.5%；台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "8504.40|JP",
   "name": "充電器、電源供應器（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_85.htm",
   "verified": "2026-12-22",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "基本稅率免稅"
  },
  {
   "type": "tariff",
   "id": "8504.40|KR",
   "name": "充電器、電源供應器（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=8504403010",
   "verified": "2026-12-17",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "WTO 協定稅率 0%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "8504.40|CN",
   "name": "充電器、電源供應器（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/8504409999",
   "verified": "2026-12-19",
   "by": "第三方稅則查詢網站 HTSHub（2026 年稅則）",
   "note": "海關官方網站無法開啟，以第三方資料核對"
  },
  {
   "type": "tariff",
   "id": "8504.40|SG",
   "name": "充電器、電源供應器（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "8504.40|EU",
   "name": "充電器、電源供應器（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "免稅"
  },
  {
   "type": "tariff",
   "id": "8504.40|US",
   "name": "充電器、電源供應器（US）",
   "source": "https://hts.usitc.gov/search?query=8504.40",
   "verified": "2026-10-27",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "8518.30|JP",
   "name": "耳機（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_85.htm",
   "verified": "2026-12-22",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "基本稅率免稅"
  },
  {
   "type": "tariff",
   "id": "8518.30|KR",
   "name": "耳機（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=8518309000",
   "verified": "2026-12-22",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "WTO 協定稅率 0%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "8518.30|CN",
   "name": "耳機（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/8518300000",
   "verified": "2026-12-22",
   "by": "第三方稅則資料庫 htshub（2026-01-18 版最惠國稅率）",
   "note": "官方稅則 PDF 這次打不開，出貨前請再查"
  },
  {
   "type": "tariff",
   "id": "8518.30|SG",
   "name": "耳機（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "8518.30|EU",
   "name": "耳機（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "免稅"
  },
  {
   "type": "tariff",
   "id": "8518.30|US",
   "name": "耳機（US）",
   "source": "https://hts.usitc.gov/search?query=8518.30",
   "verified": "2026-10-27",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "8507.60|JP",
   "name": "鋰電池、行動電源（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_85.htm",
   "verified": "2026-12-22",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "基本稅率免稅"
  },
  {
   "type": "tariff",
   "id": "8507.60|KR",
   "name": "鋰電池、行動電源（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=8507609000",
   "verified": "2026-12-22",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "基本稅率 8%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "8507.60|CN",
   "name": "鋰電池、行動電源（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/8507600090",
   "verified": "2026-12-22",
   "by": "第三方稅則查詢網站 HTSHub（2026 年稅則）",
   "note": "海關官方網站無法開啟，以第三方資料核對"
  },
  {
   "type": "tariff",
   "id": "8507.60|SG",
   "name": "鋰電池、行動電源（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "8507.60|EU",
   "name": "鋰電池、行動電源（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "協定稅率 2.7%"
  },
  {
   "type": "tariff",
   "id": "8507.60|US",
   "name": "鋰電池、行動電源（US）",
   "source": "https://hts.usitc.gov/search?query=8507.60",
   "verified": "2026-12-22",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "4820.10|JP",
   "name": "筆記本、手帳（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_48.htm",
   "verified": "2026-12-22",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "WTO 協定稅率免稅"
  },
  {
   "type": "tariff",
   "id": "4820.10|KR",
   "name": "筆記本、手帳（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=4820100000",
   "verified": "2026-12-12",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "WTO 協定稅率 0%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "4820.10|CN",
   "name": "筆記本、手帳（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/4820100000",
   "verified": "2026-12-16",
   "by": "第三方稅則查詢網站 HTSHub（2026 年稅則）",
   "note": "海關官方網站無法開啟，以第三方資料核對"
  },
  {
   "type": "tariff",
   "id": "4820.10|SG",
   "name": "筆記本、手帳（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "4820.10|EU",
   "name": "筆記本、手帳（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "免稅"
  },
  {
   "type": "tariff",
   "id": "4820.10|US",
   "name": "筆記本、手帳（US）",
   "source": "https://hts.usitc.gov/search?query=4820.10",
   "verified": "2026-12-22",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "筆記本、日記本（4820.10.20）；台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "9503.00|JP",
   "name": "玩具（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_95.htm",
   "verified": "2026-12-22",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "基本稅率免稅"
  },
  {
   "type": "tariff",
   "id": "9503.00|KR",
   "name": "玩具（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=9503003911",
   "verified": "2026-12-22",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "基本稅率 8%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "9503.00|CN",
   "name": "玩具（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/9503008900",
   "verified": "2026-12-22",
   "by": "第三方稅則查詢網站 HTSHub（2026 年稅則）",
   "note": "海關官方網站無法開啟，以第三方資料核對"
  },
  {
   "type": "tariff",
   "id": "9503.00|SG",
   "name": "玩具（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "9503.00|EU",
   "name": "玩具（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "塑膠玩具、玩偶、填充玩具、成套玩具 4.7%；木製玩具免稅"
  },
  {
   "type": "tariff",
   "id": "9503.00|US",
   "name": "玩具（US）",
   "source": "https://hts.usitc.gov/search?query=9503.00",
   "verified": "2026-10-24",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "4911.91|JP",
   "name": "印刷品、明信片、海報（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_49.htm",
   "verified": "2026-12-22",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "基本稅率免稅"
  },
  {
   "type": "tariff",
   "id": "4911.91|KR",
   "name": "印刷品、明信片、海報（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=4911919000",
   "verified": "2026-12-18",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "WTO 協定稅率 0%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "4911.91|CN",
   "name": "印刷品、明信片、海報（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/4911910090",
   "verified": "2026-12-13",
   "by": "第三方稅則查詢網站 HTSHub（2026 年稅則）",
   "note": "海關官方網站無法開啟，以第三方資料核對；該頁另列 2026 年暫定稅率 0%，出貨前請向報關行確認"
  },
  {
   "type": "tariff",
   "id": "4911.91|SG",
   "name": "印刷品、明信片、海報（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "4911.91|EU",
   "name": "印刷品、明信片、海報（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "免稅"
  },
  {
   "type": "tariff",
   "id": "4911.91|US",
   "name": "印刷品、明信片、海報（US）",
   "source": "https://hts.usitc.gov/search?query=4911.91",
   "verified": "2026-12-22",
   "by": "美國國際貿易委員會官方稅則 HTS（General 稅率）",
   "note": "台灣貨另有 Section 301，總稅率至少 10%"
  },
  {
   "type": "tariff",
   "id": "US-301",
   "name": "美國對台 Section 301 附加稅（總稅率至少 10%）",
   "source": "https://www.tariffstool.com/tariffs-from-taiwan",
   "verified": "2026-12-19",
   "by": "第三方整理，引用 FR Doc. 2026-15181",
   "note": "2026-07-24 起生效；2026-11-25 另有 excess-capacity 提案尚未生效"
  },
  {
   "type": "tariff",
   "id": "US-TW-ART",
   "name": "台美對等貿易協定 15%",
   "source": "https://ustr.gov/about/policy-offices/press-office/fact-sheets/2026/february/fact-sheet-us-taiwan-agreement-reciprocal-trade",
   "verified": "2026-12-19",
   "by": "USTR 官方 Fact Sheet＋第三方整理",
   "note": "2026-12 查證時尚未生效，程式未採用"
  },
  {
   "type": "tariff",
   "id": "7117.19|JP",
   "name": "金屬飾品（非貴金屬）（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_71.htm",
   "verified": "2026-12-22",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "WTO 協定稅率 3.7%"
  },
  {
   "type": "tariff",
   "id": "7117.19|KR",
   "name": "金屬飾品（非貴金屬）（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=7117191000",
   "verified": "2026-12-22",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "基本稅率 8%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "7117.19|CN",
   "name": "金屬飾品（非貴金屬）（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/7117190000",
   "verified": "2026-12-13",
   "by": "第三方稅則資料庫 htshub（2026-01-18 版最惠國稅率）",
   "note": "8%；官方稅則 PDF 這次打不開，出貨前請再查"
  },
  {
   "type": "tariff",
   "id": "7117.19|SG",
   "name": "金屬飾品（非貴金屬）（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "7117.19|EU",
   "name": "金屬飾品（非貴金屬）（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "4%"
  },
  {
   "type": "tariff",
   "id": "7117.19|US",
   "name": "金屬飾品（非貴金屬）（US）",
   "source": "https://tarifftrust.com/hts/7117199000/",
   "verified": "2026-12-22",
   "by": "第三方稅則網站 tarifftrust（HTS 2026 第 24 版 General 稅率）",
   "note": "7117.19.90 為 11%；官方 HTS 網頁這次讀不到內容，出貨前請再查"
  },
  {
   "type": "tariff",
   "id": "7113.11|JP",
   "name": "銀飾（JP）",
   "source": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_71.htm",
   "verified": "2026-12-22",
   "by": "日本海關官方稅則（2026-12-03 版）",
   "note": "WTO 協定稅率 5.2%"
  },
  {
   "type": "tariff",
   "id": "7113.11|KR",
   "name": "銀飾（KR）",
   "source": "https://www.customs.go.kr/ftaportalkor/ad/ftaCnvn/AllTariffRate.do?hsNo=7113110000",
   "verified": "2026-12-22",
   "by": "韓國關稅廳 FTA 入口網稅率表",
   "note": "基本稅率 8%；官方表目前列到 2025 年底"
  },
  {
   "type": "tariff",
   "id": "7113.11|CN",
   "name": "銀飾（CN）",
   "source": "https://www.htshub.com/cn-hs/detail/7113119090",
   "verified": "2026-12-22",
   "by": "第三方稅則資料庫 htshub（2026-01-18 版最惠國稅率）",
   "note": "8%；官方稅則 PDF 這次打不開，出貨前請再查"
  },
  {
   "type": "tariff",
   "id": "7113.11|SG",
   "name": "銀飾（SG）",
   "source": "https://customs.gov.sg/businesses/valuation-duties-taxes-and-fees/duties-and-dutiable-goods/",
   "verified": "2026-12-22",
   "by": "新加坡海關官方說明",
   "note": "只有酒類、菸草、汽機車、石油與生質柴油要課關稅，這項不在其中；另有 9% GST"
  },
  {
   "type": "tariff",
   "id": "7113.11|EU",
   "name": "銀飾（EU）",
   "source": "https://eur-lex.europa.eu/eli/reg_impl/2025/1926/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：2026 年合併稅則（執行規則 2025/1926）協定稅率",
   "note": "2.5%"
  },
  {
   "type": "tariff",
   "id": "7113.11|US",
   "name": "銀飾（US）",
   "source": "https://www.landedfees.com/hts/7113-11-50-00",
   "verified": "2026-12-21",
   "by": "第三方稅則網站 landedfees（HTS 2026 第 23 版 General 稅率）",
   "note": "7113.11.50（每打超過 18 美元）為 5%，更便宜的銀飾稅率較高；台灣貨另有 Section 301，總稅率至少 10%；官方 HTS 網頁這次讀不到內容，出貨前請再查"
  },
  {
   "type": "platform",
   "id": "TW",
   "name": "蝦皮購物 抽成",
   "source": "https://www.digitalorigin.tw/tools/shopee-fee-calculator/",
   "verified": "2026-12-22",
   "by": "業者整理蝦皮官方費率表",
   "note": "2026-12-11 起的新費率：一般賣家成交手續費美食多為 6.1%，其他類別多在 6–8.5%，加金流手續費 2.5%"
  },
  {
   "type": "platform",
   "id": "JP",
   "name": "Amazon.co.jp 抽成",
   "source": "https://stockcrew.co.jp/insights/amazon-fee-2026",
   "verified": "2026-12-19",
   "by": "業者整理，引用 Amazon 官方費率頁",
   "note": ""
  },
  {
   "type": "platform",
   "id": "KR",
   "name": "Coupang 抽成",
   "source": "https://www.windly.cc/blog/coupang-fees",
   "verified": "2026-12-22",
   "by": "第三方整理的 Coupang 費率（2024 年基準）",
   "note": "沒有找到公開的官方費率表，請以 Coupang Wing 後台為準"
  },
  {
   "type": "platform",
   "id": "CN",
   "name": "天貓國際 抽成",
   "source": "https://www.worldfirst.com/au/insight/ecommerce-seller-resources/selling-on-tmall-global-australia/",
   "verified": "2026-12-22",
   "by": "第三方整理的天貓國際費用（2026 年 12 月更新）",
   "note": "佣金一般 2–4%，正式費率請向平台招商詢問"
  },
  {
   "type": "platform",
   "id": "SG",
   "name": "Shopee 新加坡 抽成",
   "source": "https://www.getonecart.com/shopee-seller-fees/",
   "verified": "2026-12-21",
   "by": "第三方整理的 Shopee 新加坡 2026 年費率",
   "note": "一般賣家；新賣家前 120 天免佣金，正式費率以 Shopee 賣家中心為準"
  },
  {
   "type": "platform",
   "id": "EU",
   "name": "Amazon.de 抽成",
   "source": "https://sell.amazon.de/en/preisgestaltung",
   "verified": "2026-12-22",
   "by": "Amazon.de 官方費率表",
   "note": "電子配件 100 歐元以內的部分是 15%"
  },
  {
   "type": "platform",
   "id": "US",
   "name": "Amazon.com 抽成",
   "source": "https://sell.amazon.com/pricing",
   "verified": "2026-12-22",
   "by": "Amazon 官方費率表",
   "note": "手機充電線等電子配件：100 美元以內的部分是 15%"
  },
  {
   "type": "labelfee",
   "id": "cpf",
   "name": "Amazon Climate Pledge Friendly",
   "source": "https://evolveamz.com/climate-pledge-friendly-certification-guide/",
   "verified": "2026-12-22",
   "by": "Evolve（Amazon 顧問公司）：Climate Pledge Friendly 說明",
   "note": "第三方整理；認證費依選的標章而定"
  },
  {
   "type": "labelfee",
   "id": "oeko",
   "name": "OEKO-TEX STANDARD 100",
   "source": "https://www.millscout.com/answers/oeko-tex-standard-100-cost",
   "verified": "2026-12-22",
   "by": "MillScout：OEKO-TEX 費用",
   "note": "第三方整理；OEKO-TEX 不公開價目"
  },
  {
   "type": "labelfee",
   "id": "gots",
   "name": "GOTS 全球有機紡織品標準",
   "source": "https://global-standards.org/resources/q-a",
   "verified": "2026-12-22",
   "by": "GOTS 官方問答：認證費用",
   "note": "GOTS 給的是一般範圍，實際由驗證機構報價"
  },
  {
   "type": "labelfee",
   "id": "fsc",
   "name": "FSC 森林認證",
   "source": "https://www.fsc-deutschland.de/wp-content/uploads/FSC-POL-20-005-V3-6-EN-AAF-Policy.pdf",
   "verified": "2026-12-22",
   "by": "FSC：年度管理費政策 V3-6（2026 年 1 月生效）",
   "note": "只查證 FSC 年費；稽核費另計，要詢價"
  },
  {
   "type": "labelfee",
   "id": "eu",
   "name": "EU Ecolabel 歐盟生態標章",
   "source": "https://eur-lex.europa.eu/eli/reg/2013/782/oj/eng",
   "verified": "2026-12-22",
   "by": "歐盟公報：782/2013（EU Ecolabel 收費）",
   "note": "這是官方規費；檢測、查核和顧問費另計，要詢價"
  },
  {
   "type": "labelfee",
   "id": "eco",
   "name": "エコマーク（日本生態標章）",
   "source": "https://ecomark.jp/pdf/2025/IF250401fee.pdf",
   "verified": "2026-12-22",
   "by": "日本環境協會：2025 年 10 月起的收費公告",
   "note": "只查證官方規費"
  },
  {
   "type": "labelfee",
   "id": "bio",
   "name": "USDA BioPreferred 生物基標章",
   "source": "https://www.rd.usda.gov/programs-services/biopreferred-program/about-biopreferred/faqs",
   "verified": "2026-12-22",
   "by": "美國農業部：BioPreferred 常見問題",
   "note": "檢測約 US$400 是每個樣品，運費另計"
  },
  {
   "type": "labelfee",
   "id": "ct",
   "name": "Carbon Trust 碳足跡標籤",
   "source": "",
   "verified": null,
   "by": "",
   "note": "Carbon Trust 沒有公開價格（2026 年 11 月和 12 月的兩份比較文章也寫查不到），需要詢價"
  },
  {
   "type": "labelfee",
   "id": "cosmos",
   "name": "COSMOS Organic／Natural",
   "source": "https://icea.bio/wp-content/uploads/documenti/M6.04.09-LIST-OF-FEES-COSMOS-Ed.02-Rev.00-09.06.2022.pdf",
   "verified": "2026-12-22",
   "by": "ICEA（驗證機構）：COSMOS 收費表",
   "note": "只查證年費；稽核費另計，要詢價"
  },
  {
   "type": "labelfee",
   "id": "lb",
   "name": "Leaping Bunny 無動物實驗",
   "source": "https://www.leapingbunny.org/Web/Web/content/company-faq.aspx",
   "verified": "2026-12-21",
   "by": "Leaping Bunny：企業常見問題",
   "note": ""
  },
  {
   "type": "labelfee",
   "id": "ra",
   "name": "Rainforest Alliance 雨林聯盟",
   "source": "https://www.rainforest-alliance.org/business/certification/how-much-does-rainforest-alliance-certification-cost/",
   "verified": "2026-12-21",
   "by": "雨林聯盟：認證費用說明；CERES：永續標準價目表",
   "note": "只查證計費方式和每日費率"
  },
  {
   "type": "labelfee",
   "id": "jas",
   "name": "有機 JAS",
   "source": "https://nourin.iijan.or.jp/hubfs/nourin/info/certification-fees.pdf",
   "verified": "2026-12-22",
   "by": "長野縣農林研究財團：認證手續費（2025 年 4 月起）",
   "note": "這是日本國內收費"
  },
  {
   "type": "labelfee",
   "id": "cn10",
   "name": "中國環境標誌（十環）",
   "source": "https://mepcec.com/rzfw/hjbz/ixhjbz/gkwj/2021/2899.shtml",
   "verified": "2026-12-22",
   "by": "中環聯合：環境標誌產品認證收費分項規定",
   "note": "收費標準自 2013 年起適用；檢測費另計，要詢價"
  },
  {
   "type": "labelfee",
   "id": "kreco",
   "name": "韓國環境標誌（환경표지）",
   "source": "https://www.easylaw.go.kr/CSA/template/hwp/csm/1403/2-1-2-10/parsed/content.view.html",
   "verified": "2026-12-21",
   "by": "韓國法制處生活法令：環境標誌認證申請",
   "note": "只查證申請規費；標章使用費未查到"
  },
  {
   "type": "labelfee",
   "id": "sggl",
   "name": "Singapore Green Label",
   "source": "https://sgls.sec.org.sg/fees-validity/",
   "verified": "2026-12-22",
   "by": "新加坡環境理事會：Green Label 收費",
   "note": "檢測費另計，要詢價"
  },
  {
   "type": "labelfee",
   "id": "iso14001",
   "name": "ISO 14001 環境管理系統",
   "source": "https://www.odimorgan.com/news/2344.html",
   "verified": "2026-12-22",
   "by": "歐迪摩根（顧問公司）：2026 年 ISO 費用行情",
   "note": "顧問公司整理的行情，沒有官方定價"
  },
  {
   "type": "labelfee",
   "id": "bsci",
   "name": "amfori BSCI／SMETA 社會責任稽核",
   "source": "https://chinahandbagfactory.com/bsci-vs-sedex-audits-for-buyers-complete-comparison-guide-2026/",
   "verified": "2026-12-22",
   "by": "China Handbag Factory（製造商）：BSCI 與 Sedex 比較",
   "note": "製造商整理的行情，沒有註明出處"
  },
  {
   "type": "labelfee",
   "id": "fair",
   "name": "Fairtrade 公平貿易",
   "source": "https://www.flocert.net/app/uploads/2026/07/CERT-FeeSystem-ED-16-en.pdf",
   "verified": "2026-12-21",
   "by": "FLOCERT：公平貿易收費制度（2026 年 7 月版）",
   "note": "區間以小型貿易商計算"
  },
  {
   "type": "labelfee",
   "id": "bcorp",
   "name": "B Corp 共益企業",
   "source": "https://bcorpsea.org/certification-fees/",
   "verified": "2026-12-22",
   "by": "B Corp 東南亞：認證費用",
   "note": "台灣沒有查到公開費率，以東南亞費率代替"
  },
  {
   "type": "labelfee",
   "id": "iso9001",
   "name": "ISO 9001 品質管理系統",
   "source": "https://www.odimorgan.com/news/2344.html",
   "verified": "2026-12-22",
   "by": "歐迪摩根（顧問公司）：2026 年 ISO 費用行情",
   "note": "顧問公司整理的行情，沒有官方定價"
  },
  {
   "type": "labelfee",
   "id": "gmp",
   "name": "ISO 22716 化妝品 GMP",
   "source": "https://www.ce100.com.tw/blog/detail/127",
   "verified": "2026-12-22",
   "by": "台灣標準顧問（顧問公司）：ISO 22716 費用",
   "note": "顧問公司整理的行情，沒有官方定價"
  },
  {
   "type": "labelfee",
   "id": "haccp",
   "name": "HACCP／ISO 22000",
   "source": "https://www.gsfg.com.tw/post/haccp-cost-verification-training",
   "verified": "2026-12-22",
   "by": "綠盾食護（顧問公司）：HACCP 費用；穀研所：ISO 22000 收費",
   "note": "顧問公司整理的行情，不是官方定價"
  },
  {
   "type": "labelfee",
   "id": "mit",
   "name": "MIT 微笑標章",
   "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0030125",
   "verified": "2026-12-19",
   "by": "全國法規資料庫：MIT 微笑標章審查及發證收費標準",
   "note": ""
  },
  {
   "type": "labelfee",
   "id": "halal",
   "name": "清真 Halal 認證",
   "source": "https://www.thida.org/halal/document/fees.html",
   "verified": "2026-12-22",
   "by": "台灣清真產業品質保證推廣協會：驗證費用（2020 年 4 月）",
   "note": "其他清真機構收費可能不同"
  },
  {
   "type": "labelfee",
   "id": "vegan",
   "name": "Vegan 純素認證",
   "source": "https://vegan.org/certification",
   "verified": "2026-12-22",
   "by": "Vegan Action：認證費用",
   "note": "其他純素標章收費不同，例如 Vegan Society 單一產品約 £300 起"
  },
  {
   "type": "labelfee",
   "id": "cas",
   "name": "CAS 台灣優良農產品",
   "source": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg027102/ch07/type1/gov62/num33/images/Eg01.pdf",
   "verified": "2026-12-22",
   "by": "行政院公報：優良農產品驗證機構收費上限（2021 年 6 月）",
   "note": "公報列的是收費上限，實際收費可能較低"
  },
  {
   "type": "labelfee",
   "id": "tap",
   "name": "TAP 產銷履歷",
   "source": "https://taft.moa.gov.tw/dl-1895-b8b9338bd8d2459eb1f369fc937a4a45.html",
   "verified": "2026-12-22",
   "by": "農業部產銷履歷農產品資訊網：驗證收費上限表",
   "note": "文件沒有標示日期"
  },
  {
   "type": "labelfee",
   "id": "twog",
   "name": "台灣有機驗證",
   "source": "https://taft.moa.gov.tw/dl-1816-5bf1678a16064e17b91ede10d19e7f08.html",
   "verified": "2026-12-22",
   "by": "農業部網站：有機農產品驗證收費上限表",
   "note": "文件沒有標示日期"
  },
  {
   "type": "labelfee",
   "id": "usdaorg",
   "name": "USDA Organic 美國有機",
   "source": "https://www.ams.usda.gov/services/organic-certification/becoming-certified",
   "verified": "2026-12-05",
   "by": "美國農業部：如何取得有機認證",
   "note": "官方只給大概範圍，新台幣金額是換算估計"
  },
  {
   "type": "labelfee",
   "id": "euorg",
   "name": "EU 有機標章（歐盟葉子標）",
   "source": "https://www.ceres-cert.de/docs/transfer/3-3-0_EN.pdf",
   "verified": "2026-12-21",
   "by": "CERES（驗證機構）：有機驗證價目表（2026 年 9 月起）",
   "note": "只查證每日費率"
  },
  {
   "type": "labelfee",
   "id": "cnorg",
   "name": "中國有機產品認證",
   "source": "https://www.ofcc.org.cn/file/File/1426589646.pdf",
   "verified": "2026-12-22",
   "by": "中綠華夏有機產品認證中心：收費管理細則",
   "note": "文件沒有標示日期"
  },
  {
   "type": "labelfee",
   "id": "brc",
   "name": "BRCGS 食品安全",
   "source": "https://certify.consulting/blog/how-much-does-sqf-brcgs-certification-cost-small-us-food-company/",
   "verified": "2026-12-22",
   "by": "Certify Consulting（美國顧問公司）：BRCGS 費用；歐迪摩根：輔導行情",
   "note": "顧問公司整理的行情，沒有對照官方價目"
  },
  {
   "type": "labelfee",
   "id": "fssc",
   "name": "FSSC 22000",
   "source": "https://governancedocs.com/fssc-22000-certification-cost/",
   "verified": "2026-12-22",
   "by": "GovernanceDocs：FSSC 22000 費用；歐迪摩根：輔導行情",
   "note": "第三方整理的行情"
  },
  {
   "type": "labelfee",
   "id": "sqf",
   "name": "SQF 食品安全",
   "source": "https://certify.consulting/blog/how-much-does-sqf-brcgs-certification-cost-small-us-food-company/",
   "verified": "2026-12-22",
   "by": "Certify Consulting（美國顧問公司）：SQF 費用；歐迪摩根：輔導行情",
   "note": "顧問公司整理的行情，沒有對照官方價目"
  },
  {
   "type": "labelfee",
   "id": "ifs",
   "name": "IFS Food",
   "source": "https://summumcalidad.es/blog/2026-03-10-cuanto-cuesta-preparar-la-certificacion-ifs-food",
   "verified": "2026-12-22",
   "by": "Summum Calidad（西班牙顧問公司）：IFS Food 費用",
   "note": "西班牙行情，台灣可能不同"
  },
  {
   "type": "labelfee",
   "id": "jfs",
   "name": "JFS 日本食品安全規格",
   "source": "https://trust-navi.jp/standards/jfs/cost",
   "verified": "2026-12-22",
   "by": "トラストナビ：JFS 費用行情；JFSM：料金表",
   "note": "區間以 JFS-B 計算；只有登錄費是官方金額"
  },
  {
   "type": "labelfee",
   "id": "kinou",
   "name": "機能性表示食品",
   "source": "https://ksk-lab.co.jp/foods-with-function-claims/",
   "verified": "2026-12-22",
   "by": "機能食品研究所（顧問公司）：申報費用",
   "note": "顧問公司整理的行情；區間以文獻回顧計算"
  },
  {
   "type": "labelfee",
   "id": "tokuho",
   "name": "特定保健用食品（トクホ）",
   "source": "https://chiken-japan.co.jp/blog/foshu-clinical-trial/",
   "verified": "2026-12-22",
   "by": "臨床試驗公司 chiken-japan：トクホ臨床試驗",
   "note": "業者整理的行情；政府手續費金額未查到"
  },
  {
   "type": "labelfee",
   "id": "krhaccp",
   "name": "韓國 HACCP 認證（식약처）",
   "source": "https://www.gov.kr/mw/AA020InfoCappView.do?HighCtgCD=A06003&CappBizCD=14700000014",
   "verified": "2026-12-08",
   "by": "韓國政府 24：HACCP 認證申請",
   "note": "每個食品類型 200,000 韓元；廠房改善與輔導費另計"
  },
  {
   "type": "labelfee",
   "id": "krhfs",
   "name": "健康機能食品（건강기능식품）",
   "source": "https://medivibe.co.kr/insights/individually-recognized-ingredient-approval-process",
   "verified": "2026-12-22",
   "by": "Medivibe：個別認定型原料費用（引用韓國政府 24）",
   "note": "第三方整理；試驗費另計，要詢價"
  },
  {
   "type": "labelfee",
   "id": "cngreen",
   "name": "中國綠色食品標誌",
   "source": "https://news.cnhnb.com/rdzx/detail/424496/",
   "verified": "2026-12-22",
   "by": "惠農網：綠色食品標誌認證收費",
   "note": "第三方轉載；標誌使用費金額未查到"
  },
  {
   "type": "labelfee",
   "id": "cnbh",
   "name": "中國保健食品（藍帽子）",
   "source": "https://zwfw.samr.gov.cn/scjg/wyb/sp/2024072302581168998/",
   "verified": "2026-12-22",
   "by": "中國國家市場監督管理總局：保健食品註冊",
   "note": "只查證註冊不收費；試驗費另計，要詢價"
  },
  {
   "type": "labelfee",
   "id": "hcs",
   "name": "Healthier Choice Symbol",
   "source": "https://isomer-user-content.by.gov.sg/484/96b062e5-1163-4e7e-a0f0-ddff15a01631/hcs-faq_companies_may-2023_(final).pdf",
   "verified": "2026-12-22",
   "by": "新加坡保健促進局：HCS 業者問答（2023 年 5 月）",
   "note": "檢驗費另計，要詢價"
  },
  {
   "type": "labelfee",
   "id": "nongmo",
   "name": "Non-GMO Project Verified",
   "source": "https://www.nongmoproject.org/verification-faq/",
   "verified": "2026-12-21",
   "by": "Non-GMO Project：驗證常見問題",
   "note": "只查證每項產品費用；審查機構費用另計，要詢價"
  },
  {
   "type": "labelfee",
   "id": "nutri",
   "name": "Nutri-Score 營養評分",
   "source": "https://www.santepubliquefrance.fr/en/nutrition-and-physical-activity/nutri-score",
   "verified": "2026-12-22",
   "by": "法國公共衛生署：Nutri-Score",
   "note": "檢驗費另計，要詢價"
  },
  {
   "type": "labelfee",
   "id": "pdo",
   "name": "歐盟 PDO／PGI 地理標示",
   "source": "https://ec.europa.eu/smart-regulation/impact/ia_carried_out/docs/ia_2010/sec_2010_1525_2_en.pdf",
   "verified": "2026-11-06",
   "by": "歐盟執委會：產品品質政策影響評估（2010 年）",
   "note": "準備費用是 2010 年的調查，現在可能不同"
  },
  {
   "type": "labelfee",
   "id": "cns",
   "name": "正字標記（CNS）",
   "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0100022",
   "verified": "2026-11-18",
   "by": "全國法規資料庫：正字標記規費收費準則",
   "note": "只查證官方規費；查核與檢驗費另計，要詢價"
  },
  {
   "type": "labelfee",
   "id": "tweco2",
   "name": "第二類環保標章",
   "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=O0010014",
   "verified": "2026-12-14",
   "by": "全國法規資料庫：環境部環境保護產品證書規費收費標準",
   "note": "只查證證書費；驗證與檢測費另計，要詢價"
  },
  {
   "type": "labelfee",
   "id": "twcr",
   "name": "減碳標籤",
   "source": "",
   "verified": null,
   "by": "",
   "note": "環境部的管理要點和管理辦法都沒有列出費用"
  },
  {
   "type": "labelfee",
   "id": "greenfac",
   "name": "綠色工廠標章",
   "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0030123",
   "verified": "2026-12-22",
   "by": "全國法規資料庫：綠色工廠標章收費標準",
   "note": "只查證官方規費；輔導與改善費另計，要詢價"
  },
  {
   "type": "labelfee",
   "id": "watersave",
   "name": "省水標章",
   "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0110106",
   "verified": "2026-12-22",
   "by": "全國法規資料庫：省水標章使用許可規費收費標準",
   "note": "只查證官方規費；測試費另計，要詢價"
  },
  {
   "type": "labelfee",
   "id": "qrtrace",
   "name": "農產品生產追溯（QR Code）",
   "source": "https://kmweb.moa.gov.tw/theme_data.php?theme=news&sub_theme=variety&id=54945",
   "verified": "2026-10-14",
   "by": "農業知識入口網：國產農產品申請 QR code",
   "note": "標籤印製費另計，要詢價"
  },
  {
   "type": "labelfee",
   "id": "friendly",
   "name": "友善環境耕作",
   "source": "",
   "verified": null,
   "by": "",
   "note": "各推廣團體自訂收費，沒有公開金額"
  },
  {
   "type": "labelfee",
   "id": "twhoney",
   "name": "台灣國產蜂產品證明標章",
   "source": "",
   "verified": null,
   "by": "",
   "note": "養蜂協會依核發張數收標章費，要點沒有寫單價，另有履約保證金"
  },
  {
   "type": "labelfee",
   "id": "twpork",
   "name": "台灣豬證明標章",
   "source": "",
   "verified": null,
   "by": "",
   "note": "中央畜產會的公開說明沒有寫費用"
  },
  {
   "type": "labelfee",
   "id": "milk",
   "name": "鮮乳標章",
   "source": "",
   "verified": null,
   "by": "",
   "note": "鮮乳標章核發使用要點沒有寫費用"
  },
  {
   "type": "labelfee",
   "id": "seafood",
   "name": "海宴水產精品（漁業署評選）",
   "source": "",
   "verified": null,
   "by": "",
   "note": "漁業署網站無法開啟，評選簡章沒有查到費用"
  },
  {
   "type": "labelfee",
   "id": "twtowel",
   "name": "台灣製產品產地證明標章（毛巾、襪子等）",
   "source": "",
   "verified": null,
   "by": "",
   "note": "標章權人沒有公開收費"
  },
  {
   "type": "labelfee",
   "id": "iso14064",
   "name": "ISO 14064-1 溫室氣體盤查",
   "source": "https://www.isodiary.com/services/iso-14064.html",
   "verified": "2026-12-22",
   "by": "德宣管理顧問：ISO 14064 費用",
   "note": "顧問公司整理的行情，沒有官方定價"
  },
  {
   "type": "labelfee",
   "id": "iso50001",
   "name": "ISO 50001 能源管理系統",
   "source": "https://www.odimorgan.com/news/2344.html",
   "verified": "2026-12-22",
   "by": "歐迪摩根（顧問公司）：2026 年 ISO 費用行情",
   "note": "顧問公司整理的行情，沒有官方定價"
  },
  {
   "type": "labelfee",
   "id": "iso45001",
   "name": "ISO 45001 職業安全衛生管理",
   "source": "https://www.odimorgan.com/news/2344.html",
   "verified": "2026-12-22",
   "by": "歐迪摩根（顧問公司）：2026 年 ISO 費用行情",
   "note": "顧問公司整理的行情，沒有官方定價"
  },
  {
   "type": "labelfee",
   "id": "sa8000",
   "name": "SA8000 社會責任",
   "source": "https://sa-intl.org/resources/sa8000-certification-costs/",
   "verified": "2026-12-22",
   "by": "SAI：SA8000 認證費用",
   "note": "只查證自評費和稽核日薪"
  },
  {
   "type": "labelfee",
   "id": "grs",
   "name": "GRS 全球回收標準",
   "source": "https://textileexchange.org/faq/what-is-the-cost-of-grs-or-rcs-certification/",
   "verified": "2026-12-22",
   "by": "Textile Exchange：GRS 認證費用",
   "note": "官方給的是估計值"
  },
  {
   "type": "labelfee",
   "id": "bluesign",
   "name": "bluesign 紡織化學品管理",
   "source": "https://www.sts2030.ch/project/bluesign-system/?lang=en",
   "verified": "2026-12-22",
   "by": "瑞士永續紡織計畫 STS 2030：bluesign 費用",
   "note": "bluesign 不公開價目，由此計畫頁面列出"
  },
  {
   "type": "labelfee",
   "id": "c2c",
   "name": "Cradle to Cradle Certified",
   "source": "https://cms.c2ccertified.org/assets/pol_c2c-certified-fees_final_05225_effective-1-july-2025.pdf",
   "verified": "2026-12-22",
   "by": "Cradle to Cradle：收費表（2025 年 7 月起）",
   "note": "只查證官方規費；評估與檢測費另計，要詢價"
  },
  {
   "type": "labelfee",
   "id": "rspo",
   "name": "RSPO 永續棕櫚油",
   "source": "https://rspo.org/as-an-organisation/membership/membership-categories/supply-chain-associates/",
   "verified": "2026-12-22",
   "by": "RSPO：供應鏈會員",
   "note": "只查證會員費；稽核費另計，要詢價"
  },
  {
   "type": "labelfee",
   "id": "msc",
   "name": "MSC 永續漁業／ASC 永續養殖",
   "source": "https://www.msc.org/for-business/use-the-blue-msc-label/apply",
   "verified": "2026-12-22",
   "by": "MSC：標章使用費",
   "note": "只查證 MSC 標章費；稽核費另計，要詢價，ASC 未另外查證"
  },
  {
   "type": "labelfee",
   "id": "craft",
   "name": "台灣優良工藝品評鑑",
   "source": "",
   "verified": null,
   "by": "",
   "note": "公開的評鑑報導和簡章資料查不到費用"
  },
  {
   "type": "labelfee",
   "id": "gi",
   "name": "產地證明標章（地理標示）",
   "source": "https://ianthro.ioe.sinica.edu.tw/wp-content/uploads/2021/01/TJA17-2-3.pdf",
   "verified": "2026-12-16",
   "by": "臺灣人類學刊論文引用池上米標章使用規約（2015 年）",
   "note": "只有池上米的例子，其他產地收費自訂"
  },
  {
   "type": "labelfee",
   "id": "kosher",
   "name": "Kosher 猶太潔食",
   "source": "https://akckosher.org/faqs-2/",
   "verified": "2026-12-22",
   "by": "AKC Kosher：常見問題",
   "note": "只查證最低年費"
  },
  {
   "type": "labelfee",
   "id": "veg",
   "name": "台灣素食標示（全素／蛋奶素／五辛素）",
   "source": "https://www.mohw.gov.tw/cp-3162-27546-1.html",
   "verified": "2026-12-22",
   "by": "衛生福利部：素食五種標示",
   "note": "來源是 2009 年公告；印刷費另計，要詢價"
  },
  {
   "type": "labelfee",
   "id": "twgreen",
   "name": "環保標章（台灣綠色標章）",
   "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=O0010014",
   "verified": "2026-12-19",
   "by": "全國法規資料庫：環境部環境保護產品證書規費收費標準",
   "note": ""
  },
  {
   "type": "labelfee",
   "id": "twcfp",
   "name": "台灣碳足跡標籤",
   "source": "https://www.tari.gov.tw/scholars/100up/2-%E6%8A%80%E8%A1%93%E6%9C%8D%E5%8B%99/%E7%AC%AC109%E6%9C%9F/8.pdf",
   "verified": "2026-12-22",
   "by": "農業試驗所：碳標籤推動可行性（2017 年 3 月）",
   "note": "2017 年的估計，現在的價格可能不同"
  },
  {
   "type": "labelfee",
   "id": "tqf",
   "name": "TQF 台灣優良食品",
   "source": "https://www.cgprdi.org.tw/Page?itemid=125&mid=1257",
   "verified": "2026-12-22",
   "by": "中華穀類食品工業技術研究所：TQF 驗證收費",
   "note": "其他驗證機構收費可能不同"
  },
  {
   "type": "labelfee",
   "id": "hf",
   "name": "健康食品（小綠人）",
   "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0040127",
   "verified": "2026-12-15",
   "by": "全國法規資料庫：健康食品查驗登記審查費證書費收費標準",
   "note": "只查證官方規費；試驗費另計，要詢價"
  },
  {
   "type": "labelfee",
   "id": "energy",
   "name": "節能標章",
   "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0130029",
   "verified": "2026-12-22",
   "by": "全國法規資料庫：節能標章規費收費標準",
   "note": "只查證官方規費；測試費另計，要詢價"
  },
  {
   "type": "subsidy",
   "id": "organic",
   "name": "有機驗證及檢驗費補助",
   "source": "https://orgws.kcg.gov.tw/001/KcgOrgUploadFiles/398/RelFile/73411/520579/0f37c9ad-1a73-4600-b6c9-b7e83a0b7151.pdf",
   "verified": "2026-12-19",
   "by": "115 年度補助作業規定（地方政府轉載）",
   "note": ""
  },
  {
   "type": "subsidy",
   "id": "tap",
   "name": "產銷履歷驗證費用補助",
   "source": "https://www.moa.gov.tw/redirect_files.php?id=57295",
   "verified": "2026-12-19",
   "by": "農業部作業規定（含修正草案）",
   "note": ""
  },
  {
   "type": "subsidy",
   "id": "mit-waiver",
   "name": "MIT 微笑標章規費減免",
   "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0030125",
   "verified": "2026-12-19",
   "by": "全國法規資料庫",
   "note": ""
  },
  {
   "type": "subsidy",
   "id": "moea-carbon",
   "name": "服務業節能減碳輔導（含碳足跡盤查）",
   "source": "https://www.moea.gov.tw/MNS/populace/news/EpaperDetail.aspx?volume=20260309",
   "verified": "2026-12-19",
   "by": "經濟部電子報（115 年 3 月 31 日截止）",
   "note": ""
  },
  {
   "type": "subsidy",
   "id": "sme-netzero",
   "name": "中小企業淨零＋數位一站式服務",
   "source": "https://www.moea.gov.tw/MNS/populace/news/EpaperDetail.aspx?volume=20260309",
   "verified": "2026-12-19",
   "by": "經濟部電子報",
   "note": ""
  },
  {
   "type": "subsidy",
   "id": "boft-channel",
   "name": "補助企業布建海外通路計畫",
   "source": "https://udn.com/news/story/7243/9601217",
   "verified": "2026-12-19",
   "by": "新聞報導（115 年 10 月 30 日截止）",
   "note": ""
  },
  {
   "type": "channel",
   "id": "pinkoi",
   "name": "Pinkoi 平台服務費",
   "source": "https://uptogo.com.tw/%E5%9C%8B%E9%9A%9B/pinkoi%E6%98%AF%E5%93%AA%E5%9C%8B%E7%9A%84%EF%BC%9F/",
   "verified": "2026-12-22",
   "by": "業者整理；15% 加 15 元與 Pinkoi 官方跨境訂單說明相同",
   "note": "15% 加 15 元，另加 5% 營業稅。官方說明頁只寫跨境訂單的費率，國內訂單以你的合約為準。"
  },
  {
   "type": "channel",
   "id": "market",
   "name": "市集攤位費",
   "source": "https://howdy-creative.co/creative-market-budget/",
   "verified": "2026-12-22",
   "by": "業者整理的文創市集行情（2025 年 7 月）",
   "note": "場地租金每天 500–5,000 元，顧攤 8–10 小時；一天賣幾件沒有公開統計，由你自己填"
  },
  {
   "type": "channel",
   "id": "consign",
   "name": "寄賣抽成",
   "source": "https://www.tlm.taichung.gov.tw/df_ufiles/b/%E8%87%BA%E4%B8%AD%E6%96%87%E5%AD%B8%E9%A4%A8%E6%96%87%E5%89%B5%E5%B0%8F%E8%88%96%E5%95%86%E5%93%81%E5%AF%84%E5%94%AE%E5%95%86%E5%93%81%E4%BD%9C%E6%A5%AD%E8%A6%81%E9%BB%9E.pdf",
   "verified": "2026-12-22",
   "by": "臺中文學館與新北十三行博物館的寄售作業要點",
   "note": "兩間公立館所都是一般商品抽 40%、館方主題商品抽 30%；一般店家的抽成依各店合約。"
  },
  {
   "type": "channel",
   "id": "wholesale",
   "name": "批發價折數",
   "source": "https://blog.pinkoi.com/tw/become-designer/1rhkuhay/",
   "verified": "2026-12-22",
   "by": "Pinkoi 給設計師的定價教學（2021 年）",
   "note": "定價教學的算法是批發價等於零售價的一半，實際折數由你和店家談。"
  },
  {
   "type": "channel",
   "id": "farm",
   "name": "農民直銷站管理費",
   "source": "https://www.newsmarket.com.tw/blog/131889/",
   "verified": "2026-12-22",
   "by": "上下游新聞報導玉溪農會；農業知識入口網也寫平均 15%",
   "note": "玉溪農會生鮮收 15%、加工品收 20%，其他農會可能不同。"
  },
  {
   "type": "wage",
   "id": "TW",
   "name": "台灣最低時薪",
   "source": "https://www.thenewslens.com/article/271852",
   "verified": "2026-12-22",
   "by": "新聞報導（引用勞動部公告）",
   "note": "2026 年每小時 196 元，2027-01-01 起 205 元"
  },
  {
   "type": "labeluse",
   "id": "cpf",
   "name": "拿到 Amazon Climate Pledge Friendly 之後能做什麼",
   "source": "https://press.aboutamazon.com/jp/2024/10/amazon-launches-climate-pledge-friendly-program-in-japan",
   "verified": "2026-12-23",
   "by": "Amazon 日本官方新聞稿：2024 年 10 月 23 日在 Amazon.co.jp 和 Amazon ビジネス開始",
   "note": "綠葉圖示顯示在商品詳細頁；依 40 多個第三方認證機構的標準認定，例如雨林聯盟、エコマーク"
  },
  {
   "type": "labeluse",
   "id": "ra",
   "name": "拿到雨林聯盟認證之後能做什麼",
   "source": "https://knowledge.rainforest-alliance.org/docs/labeling-and-claims-policy",
   "verified": "2026-12-23",
   "by": "雨林聯盟 Labeling and Claims Policy 1.3 版（2026-12-09 生效）、雨林聯盟常見問題（認證原料比例）、Amazon 日本官方新聞稿",
   "note": "單一原料商品要有 90% 以上認證原料才能在包裝上用標章；使用前要登記、簽授權合約，並經審核核准"
  },
  {
   "type": "labeluse",
   "id": "iso14064",
   "name": "拿到 ISO 14064-1 查證之後能做什麼",
   "source": "https://www.nsai.ie/certification/carbon-accounting/",
   "verified": "2026-12-23",
   "by": "愛爾蘭國家標準局（NSAI）：碳盤查查證說明",
   "note": "ISO 官網拒絕自動讀取，沒有直接對照 ISO 原文"
  },
  {
   "type": "claim",
   "id": "tw-ftc",
   "name": "公平交易委員會：不實廣告規範",
   "source": "https://www.ftc.gov.tw/upload/promo/5-1140815.pdf",
   "verified": "2026-12-21",
   "by": "公平交易法第 21、42 條",
   "note": "條文沒有特別列出環保宣稱，是依不實廣告的一般規定判斷；台灣目前沒有專門的漂綠法"
  },
  {
   "type": "claim",
   "id": "tw-moenv",
   "name": "環境部：反漂綠指引（草案）",
   "source": "https://service.cca.gov.tw/File/Get/cca/zh-tw/ojotSa77TBK2BMx",
   "verified": "2026-12-23",
   "by": "環境部氣候變遷署 2026-11-04 說明會簡報",
   "note": "還是草案，對象是企業使用永續獎項與標章，正式內容可能調整"
  },
  {
   "type": "claim",
   "id": "tw-org",
   "name": "有機農業促進法",
   "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=M0030093",
   "verified": "2026-12-23",
   "by": "全國法規資料庫：第 16、31 條",
   "note": ""
  },
  {
   "type": "claim",
   "id": "tw-food",
   "name": "食品安全衛生管理法",
   "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0040001",
   "verified": "2026-12-22",
   "by": "全國法規資料庫：第 28、45 條",
   "note": ""
  },
  {
   "type": "claim",
   "id": "tw-nat",
   "name": "食藥署食品標示問答",
   "source": "https://www.fda.gov.tw/tc/includes/GetFile.ashx?cid=42306&id=f639057138540044743",
   "verified": "2026-12-22",
   "by": "衛福部食藥署：Q17 天然蘋果汁",
   "note": "問答是針對還原果汁的案例"
  },
  {
   "type": "claim",
   "id": "tw-wash",
   "name": "食藥署：食品用洗潔劑標示",
   "source": "https://www.fda.gov.tw/TC/siteListContent.aspx?id=51210",
   "verified": "2026-12-22",
   "by": "衛福部食藥署 2024-04-16 文章",
   "note": "是食藥署文章的摘要，不是法規條文"
  },
  {
   "type": "claim",
   "id": "jp-moe",
   "name": "環境省《環境表示ガイドライン》",
   "source": "https://www.env.go.jp/content/000390026.pdf",
   "verified": "2026-12-22",
   "by": "日本環境省：令和 8 年 3 月版",
   "note": "這是指引；實際處分依景品表示法"
  },
  {
   "type": "claim",
   "id": "jp-bio",
   "name": "日本消費者廳：生分解性改正命令",
   "source": "https://www.caa.go.jp/notice/assets/representation_cms207_221223_01.pdf",
   "verified": "2026-12-23",
   "by": "日本消費者廳 2022-12-23 公告",
   "note": "這一份是其中兩家業者的命令"
  },
  {
   "type": "claim",
   "id": "jp-org",
   "name": "農林水產省：有機食品檢查認證制度",
   "source": "https://www.maff.go.jp/j/jas/jas_kikaku/yuuki.html",
   "verified": "2026-12-22",
   "by": "日本農林水產省",
   "note": ""
  },
  {
   "type": "claim",
   "id": "jp-nopest",
   "name": "特別栽培農產物標示指引",
   "source": "https://www.pref.kagoshima.jp/ag04/kurashi-kankyo/syoku/hyozi/gaiyo/documents/553_20220317091538-1.pdf",
   "verified": "2026-12-23",
   "by": "農林水產省說明資料（平成 19 年 3 月修正），鹿兒島縣網站轉載",
   "note": "農林水產省 Q&A（平成 20 年 6 月）問 6 說法相同"
  },
  {
   "type": "claim",
   "id": "kr-guide",
   "name": "韓國環境宣稱聯合指引（新聞報導）",
   "source": "https://view.asiae.co.kr/article/2026113010281145899",
   "verified": "2026-11-30",
   "by": "亞洲經濟 2026-11-30：氣候能源環境部、公平交易委員會聯合指引",
   "note": "讀的是新聞報導，不是指引原文；指引是自我檢查用，不是最終法律判斷"
  },
  {
   "type": "claim",
   "id": "kr-org",
   "name": "親環境農漁業法：標示限制",
   "source": "https://easylaw.go.kr/CSP/CnpClsMain.laf?popMenu=ov&csmSeq=1007&ccfNo=3&cciNo=2&cnpClsNo=1",
   "verified": "2026-11-11",
   "by": "韓國法制處 easylaw：第 30、60 條",
   "note": ""
  },
  {
   "type": "claim",
   "id": "cn-ad",
   "name": "中國廣告法",
   "source": "https://www.gov.cn/guoqing/2021-10/29/content_5647620.htm",
   "verified": "2026-12-23",
   "by": "中國政府網：第 4、9、11、28、55、57 條",
   "note": ""
  },
  {
   "type": "claim",
   "id": "cn-org",
   "name": "有機產品認證管理辦法",
   "source": "https://www.gov.cn/zhengce/2022-10/25/content_5723496.htm",
   "verified": "2026-12-21",
   "by": "中國政府網：第 35、50 條",
   "note": ""
  },
  {
   "type": "claim",
   "id": "cn-noadd",
   "name": "GB 7718-2025 預包裝食品標籤通則",
   "source": "https://scjgj.quanzhou.gov.cn/xxgk/zfxxgk/fdzdgknr/ywgz/202605/P020260507404214105782.pdf",
   "verified": "2026-12-22",
   "by": "泉州市市場監管局轉載標準與解讀：4.4.2.2、A.5.3",
   "note": "實施日 2027 年 3 月 16 日依光明網 2026-11-20 報導"
  },
  {
   "type": "claim",
   "id": "sg-ccs",
   "name": "新加坡 CCS 商品品質宣稱指南",
   "source": "https://www.ccs.gov.sg/consumer-protection/legislation-and-guidelines/guide-on-quality-related-claims/",
   "verified": "2026-12-22",
   "by": "新加坡競爭與消費者委員會：2025 年 10 月指南全文",
   "note": "違反時依消費者保護（公平交易）法處理"
  },
  {
   "type": "claim",
   "id": "sg-org",
   "name": "新加坡食品局：有機宣稱",
   "source": "https://ask.gov.sg/sfa/questions/cmvhqftxr01un2w0141shx66n",
   "verified": "2026-12-23",
   "by": "新加坡食品局 SFA 問答：食品規例 9B(5)",
   "note": ""
  },
  {
   "type": "claim",
   "id": "eu-ecgt",
   "name": "歐盟指令 2024/825",
   "source": "https://eur-lex.europa.eu/eli/dir/2024/825/oj",
   "verified": "2026-12-23",
   "by": "歐盟公報全文：前言第 9、10 點，附件第 2a、4a、4b、4c、10a 點",
   "note": "各會員國再轉成國內法執行"
  },
  {
   "type": "claim",
   "id": "eu-org",
   "name": "歐盟有機規則 2018/848",
   "source": "https://eur-lex.europa.eu/eli/reg/2018/848/oj",
   "verified": "2026-12-23",
   "by": "歐盟公報：第 30 條",
   "note": ""
  },
  {
   "type": "claim",
   "id": "us-green",
   "name": "FTC 綠色指南 16 CFR 260",
   "source": "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-260",
   "verified": "2026-12-23",
   "by": "美國 eCFR：260.2 到 260.13",
   "note": "讀的是保存副本；這是 FTC 的解釋性指南"
  },
  {
   "type": "claim",
   "id": "us-org",
   "name": "USDA 有機標示規則",
   "source": "https://www.ams.usda.gov/rules-regulations/organic/labeling",
   "verified": "2026-12-20",
   "by": "美國農業部 AMS",
   "note": ""
  },
  {
   "type": "ship",
   "id": "epac",
   "name": "國際 e 小包資費",
   "source": "https://www.post.gov.tw/post/internet/Postal/index.jsp?ID=1521427719836",
   "verified": "2026-12-23",
   "by": "中華郵政：國際 e 小包資費表（2026-04-01 起）",
   "note": "亞洲首 100 公克 100 元、每續 100 公克 20 元；歐洲 160／25；美國 200／40"
  },
  {
   "type": "ship",
   "id": "ems",
   "name": "國際快捷（EMS）商品資費與天數",
   "source": "https://www.post.gov.tw/post/internet/Postal/index.jsp?ID=2010207",
   "verified": "2026-12-22",
   "by": "中華郵政：國際快捷資費表（2021-03-08 起）、寄達天數表、美國資費表",
   "note": "日本、韓國用「亞洲其他國家」的價格；不含緊急附加費"
  },
  {
   "type": "ship",
   "id": "airp",
   "name": "國際航空包裹資費",
   "source": "https://www.post.gov.tw/post/internet/Postal/index_list_all.jsp?ID=2030205",
   "verified": "2026-12-22",
   "by": "中華郵政：國際航空包裹常用資費表（2021-03-08 起）",
   "note": "不含緊急附加費"
  },
  {
   "type": "ship",
   "id": "seap",
   "name": "國際水陸包裹資費",
   "source": "https://www.post.gov.tw/post/internet/Postal/index_list_all.jsp?ID=2030207",
   "verified": "2026-12-23",
   "by": "中華郵政：國際水陸包裹常用資費表（2021-03-08 起）",
   "note": "只列日本、新加坡、美國；不含緊急附加費"
  },
  {
   "type": "ship",
   "id": "cn-epac",
   "name": "兩岸郵政 e 小包資費",
   "source": "https://www.post.gov.tw/post/internet/Postal/index.jsp?ID=1404380075391",
   "verified": "2026-12-22",
   "by": "中華郵政：兩岸郵政 e 小包資費表",
   "note": "用第 1 區價格"
  },
  {
   "type": "ship",
   "id": "cn-ems",
   "name": "兩岸郵政快捷資費",
   "source": "https://www.post.gov.tw/post/internet/Postal/index.jsp?ID=2010404",
   "verified": "2026-12-23",
   "by": "中華郵政：兩岸郵政速遞資費表（2016-11-24 起）",
   "note": "用第 2 區空運價格；海運暫停收寄"
  },
  {
   "type": "ship",
   "id": "post-dom",
   "name": "郵局國內包裹資費",
   "source": "https://www.post.gov.tw/post/internet/Postal/index.jsp?ID=2030103",
   "verified": "2026-12-22",
   "by": "中華郵政：國內包裹資費表",
   "note": "用不同縣市互寄的宅配價"
  },
  {
   "type": "ship",
   "id": "tcat",
   "name": "黑貓宅急便常溫運費",
   "source": "https://shipmeow.com.tw/service/tcat-room/",
   "verified": "2026-12-19",
   "by": "第三方整理的黑貓宅急便運費",
   "note": "本島互寄的一般價，簽約價另談"
  },
  {
   "type": "ship",
   "id": "c711",
   "name": "7-11 交貨便運費",
   "source": "https://www.money101.com.tw/blog/7-11-店到店寄貨教學-尺寸多大運費多少錢",
   "verified": "2026-12-23",
   "by": "第三方整理，引用 7-ELEVEN 交貨便（2026-10-30）",
   "note": "依申報價值分五級，60–100 元"
  },
  {
   "type": "ship",
   "id": "us-duty",
   "name": "寄美國郵件預付關稅",
   "source": "https://www.cna.com.tw/news/ahel/202605250170.aspx",
   "verified": "2026-12-22",
   "by": "中央社：2026-06-01 起寄美國郵件由寄件人預付關稅",
   "note": "代辦報關費的金額報導沒有寫"
  },
  {
   "type": "ship",
   "id": "vol",
   "name": "郵局材積重（÷6,000）與尺寸上限",
   "source": "https://www.post.gov.tw/post/internet/Postal/index_list_all.jsp?ID=2030205",
   "verified": "2026-12-26",
   "by": "中華郵政：國際包裹、國際快捷、兩岸郵政 e 小包資費頁和國際 e 小包說明頁",
   "note": "國際包裹、快捷和兩岸 e 小包用材積重和實際重量取大的；國際 e 小包只看實際重量，最長邊 60 公分、三邊合計 90 公分。航空包裹尺寸：日韓星 150／300、德國 105／200、美國 152／274 公分。兩岸快捷的頁面沒有寫材積重"
  },
  {
   "type": "ship",
   "id": "us-mpf",
   "name": "寄美國郵件的進口處理費",
   "source": "https://www.cna.com.tw/news/ahel/202607230093.aspx",
   "verified": "2026-12-26",
   "by": "中央社引用中華郵政公告",
   "note": "2026-07-24 起，每件商品類郵件 2 美元，不論有沒有關稅；換算用海關匯率"
  },
  {
   "type": "ship",
   "id": "exp-div",
   "name": "國際快遞材積重（÷5,000）與進位",
   "source": "https://mydhl.express.dhl/content/dam/downloads/tw/zh/rate-guide/service_and_rate_guide_tw_zh_2025.pdf.coredownload.pdf",
   "verified": "2026-12-26",
   "by": "DHL Express 台灣服務與價格指南（2025）；UPS 台灣指南（2024）同為 5,000",
   "note": "30 公斤以內進位到 0.5 公斤，以上進位到 1 公斤。FedEx 台灣沒有查到，請看報價單"
  },
  {
   "type": "ship",
   "id": "exp-fuel",
   "name": "DHL 國際快遞燃油附加費",
   "source": "https://www.dhl.com/tw-en/home/express/products-and-solutions/products-and-services-overview/surcharges/fuel-surcharge.html",
   "verified": "2026-12-26",
   "by": "DHL Express 台灣官網，每週更新",
   "note": "只給參考連結，不放預設值；2026-12-28 到 2027-01-03 為 39.25%"
  },
  {
   "type": "ship",
   "id": "lcl",
   "name": "海運併櫃計費方式（重量或體積取大）",
   "source": "https://www.dhl.com/tw-en/home/global-forwarding/freight-forwarding-education-center/the-cost-drivers-of-lcl-rates.html",
   "verified": "2026-12-26",
   "by": "DHL Global Forwarding：LCL 費用說明",
   "note": "重量用公噸、體積用立方公尺，同一個單價取大的計費；單價沒有公開資料，由使用者填"
  },
  {
   "type": "fx",
   "id": "gc331",
   "name": "海關報關匯率",
   "source": "https://tradepiloter.com/exchange-rates",
   "verified": "2026-12-23",
   "by": "第三方轉載海關每旬匯率（GC331）",
   "note": "適用 2026-12-21 到 12-31，每旬更新；海關原始頁面無法自動開啟"
  },
  {
   "type": "tax",
   "id": "us-301",
   "name": "美國 Section 301 附加稅（台灣 10%）與豁免清單",
   "source": "https://ustr.gov/sites/default/files/files/Press/Releases/2026/FLIP%20301%20Investigation%20Final%20Action%20FRN%207-23-26%20FINAL.pdf",
   "verified": "2026-12-26",
   "by": "USTR 2026-07-23 公告：台灣適用一般稅率加附加稅合計 10%，一般稅率已達 10% 就不加；豁免清單 U.S. note 52(b)",
   "note": "2026-07-24 起。清單裡有烘焙咖啡 0901.21、綠茶 0902.10、烏龍茶與紅茶 0902.30。第二案（產能過剩）2027 年 1 月開聽證會，稅率可能再變"
  },
  {
   "type": "tax",
   "id": "wto",
   "name": "用售價當課稅價格",
   "source": "https://www.wto.org/english/docs_e/legal_e/20-val_01_e.htm",
   "verified": "2026-12-23",
   "by": "WTO 估價協定第 1 條：以交易價格為準",
   "note": "有些國家會把運費也算進課稅價格，實際以海關核定為準"
  },
  {
   "type": "tax",
   "id": "jp-ct",
   "name": "日本消費稅 10%、食品 8%",
   "source": "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6102.htm",
   "verified": "2026-12-22",
   "by": "日本國稅廳：消費稅輕減稅率說明",
   "note": "食品（酒類除外）8%；政府預告 2027 年 4 月起食品稅率會調整"
  },
  {
   "type": "tax",
   "id": "jp-min",
   "name": "日本 1 萬日圓以下免稅",
   "source": "https://www.customs.go.jp/tetsuzuki/c-answer/imtsukan/1006_jr.htm",
   "verified": "2026-12-23",
   "by": "日本海關：課稅價格 1 萬日圓以下的免稅說明",
   "note": "針織衣物、皮革包袋和鞋類等不適用"
  },
  {
   "type": "tax",
   "id": "jp-2028",
   "name": "日本 2028 年起跨境網購小額商品課消費稅",
   "source": "https://www.nta.go.jp/publication/pamph/shohi/denshisho/index.htm",
   "verified": "2026-12-25",
   "by": "日本國稅廳「國境を越えた電子商取引に係る課税」：令和 10 年 4 月 1 日以後的通信販售適用",
   "note": "從國外寄到日本、每件 1 萬日圓（未稅）以下的網購商品，視為日本國內交易課消費稅；透過國稅廳指定的平台賣的由平台繳；賣家可自願登記，登記後進口時不再重複課稅"
  },
  {
   "type": "tax",
   "id": "kr-vat",
   "name": "韓國附加價值稅 10%",
   "source": "https://www.customs.go.kr/kcs/ad/tax/BuyTaxCalculation.do?mi=2853",
   "verified": "2026-12-23",
   "by": "韓國關稅廳：海外直購稅額計算",
   "note": ""
  },
  {
   "type": "tax",
   "id": "kr-min",
   "name": "韓國 150 美元以下自用品免稅",
   "source": "https://www.customs.go.kr/kcs/ad/tax/BuyTaxCalculation.do?mi=2853",
   "verified": "2026-12-23",
   "by": "韓國關稅廳：海外直購稅額計算",
   "note": "超過時整筆課稅"
  },
  {
   "type": "tax",
   "id": "cn-vat",
   "name": "中國進口增值稅 13%、農產品 9%",
   "source": "https://fgk.chinatax.gov.cn/zcfgk/c100009/c5237365/content.html",
   "verified": "2026-12-22",
   "by": "中國增值稅法第 10 條（2026-01-01 施行）",
   "note": "跨境電商零售進口按 70% 徵收；消費稅沒有算進去"
  },
  {
   "type": "tax",
   "id": "eu-vat",
   "name": "德國增值稅 19%、食品 7%",
   "source": "https://www.gtai.de/en/invest/investment-guide/value-added-tax-561538",
   "verified": "2026-10-22",
   "by": "德國貿易投資署 GTAI：增值稅",
   "note": "歐盟各國稅率不同，這裡用 Amazon.de 所在的德國；飲料等例外請再確認"
  },
  {
   "type": "co2",
   "id": "air",
   "name": "空運碳排係數與機場距離",
   "source": "https://carbonprice.co.uk/ghg-conversion-factors",
   "verified": "2026-12-23",
   "by": "第三方轉載英國政府 2026 年溫室氣體係數；機場座標取自 OurAirports 開放資料",
   "note": "長程航空貨運含輻射強迫，每公噸公里 0.89939 kg CO₂e"
  },
  {
   "type": "pack",
   "id": "wash",
   "name": "洗標單價",
   "source": "https://www.print1689.com.tw/information.asp?id=116",
   "verified": "2026-12-23",
   "by": "印刷廠公開報價",
   "note": "單色單面 500 片 3,000 元，折合每片 6 元"
  },
  {
   "type": "pack",
   "id": "sticker",
   "name": "貼紙單價",
   "source": "https://stick.regis.com.tw/stick_price.asp",
   "verified": "2026-12-23",
   "by": "印刷廠公開價目表",
   "note": "5×5 公分銅版亮膜 500 張 570 元"
  },
  {
   "type": "pack",
   "id": "box",
   "name": "牛皮飛機盒單價",
   "source": "https://www.bagbag.com.tw/product-detail-3277598.html",
   "verified": "2026-12-23",
   "by": "包材行公開售價",
   "note": "12.5×12.5×4 公分，每包 10 個 140 元"
  },
  {
   "type": "pack",
   "id": "carton",
   "name": "出貨紙箱單價",
   "source": "https://www.boxes.com.tw/item.html",
   "verified": "2026-12-22",
   "by": "包材行公開價目表",
   "note": "3A1（A4 大小）1–99 個每個 29 元，500 個以上 23 元"
  },
  {
   "type": "pack",
   "id": "bubble",
   "name": "氣泡袋單價",
   "source": "https://www.boxes.com.tw/i_package.php",
   "verified": "2026-12-23",
   "by": "包材行公開價目表",
   "note": "17×25 公分 2 元、25×35 公分 3 元、33×45 公分 5 元"
  },
  {
   "type": "pack",
   "id": "anti",
   "name": "抗靜電氣泡袋單價",
   "source": "https://www.boxes.com.tw/i_package.php",
   "verified": "2026-12-23",
   "by": "包材行公開價目表",
   "note": "15×20 公分 4 元"
  },
  {
   "type": "pack",
   "id": "desic",
   "name": "乾燥劑單價",
   "source": "https://www.da-sing.com/products_detail/532",
   "verified": "2026-12-23",
   "by": "包材行公開售價",
   "note": "10 公克 100 包 263 元"
  },
  {
   "type": "pack",
   "id": "opp",
   "name": "OPP 自黏袋單價",
   "source": "https://tw.bid.yahoo.com/item/100167067735",
   "verified": "2026-10-24",
   "by": "拍賣賣場公開售價",
   "note": "100 個 60 元，尺寸請問賣家"
  },
  {
   "type": "pack",
   "id": "vac",
   "name": "食品級真空袋單價",
   "source": "https://www.da-sing.com/products_detail/20",
   "verified": "2026-12-23",
   "by": "包材行公開售價",
   "note": "小尺寸 100 個 51–142 元，這裡用最低價"
  }
 ]
};
window.CG_verified=function(type,id){var x=(window.CG_SOURCES.items||[]).find(function(i){return i.type===type&&i.id===id});return x||null};
window.CG_verifiedLabel=function(type,id){var x=window.CG_verified(type,id);if(!x||!x.verified)return '尚未查證';return '最後查證 '+x.verified};
