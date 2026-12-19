# UdyamMitra AI

A trilingual first-batch planner for the GHCI 2027 Founder’s Edge challenge. It helps a first-time seller turn an idea into a price survey and use the replies to decide whether to resize a batch. The founder chooses what to share with a buyer, shopkeeper or mentor.

## Run the prototype

Download the repository, extract the archive and open **index.html** in a modern browser. It includes the application and trained weights. The planner, calculations and draft generation run without internet, installation, login or API credentials. If a file preview shows the source, save the file and open it locally. Use a device with fonts for the selected language.

The default scenario uses fictional data. You can edit product, town, budget, selling price and costs. The calculator assumes whole rupees and whole packs. All amounts and quantities must be between 0 and 999,999. Price and planned quantity must be positive.

## A five-minute walkthrough

1. Choose Kannada, Hindi or English. The sample is ragi chakli in Yadgir with a ₹10,000 spending limit. Custom product and place names stay as entered.
2. Open Costs. Make 30 packs at ₹30 each with ₹300 in fixed costs. Set the price to ₹35 to see the ₹150 sellout loss. Restore ₹50. The plan needs 24 sales.
3. Generate a message for neighbours. Ask a shopkeeper about alternatives or prices. Regenerate to vary wording. Edit before copying. The app never sends messages.
4. In Replies, enter 18 packs. Compare a ₹300 shortfall on 30 made with the smaller alternative. Try opening Mentor now to see a question about the six-pack gap.
5. Return to Replies. Try 18 packs. Upfront spending falls by ₹360 to ₹840. If all sell, the surplus is ₹60. Two missed sales leave a ₹40 loss. Recheck costs and demand before committing.
6. Generate a new mentor note and download your text plan. Try a smaller spending limit or a different selling price. Changing product, town or price clears prior interest because the original survey no longer applies.

## The numbers

| Measure | Definition |
| --- | --- |
| Upfront cost | Fixed batch cost + packs made × cost per pack |
| Sales needed for this batch | Upfront cost divided by price, rounded up |
| Simulated sales | The smaller of indicated interest and available packs |
| Simulated result | Simulated sales × price minus the full upfront cost |
| Downside | Remove two packs from indicated interest, floor at zero and recalculate |
| Smaller batch | Keep fixed cost and per-pack cost unchanged. Make only the indicated quantity if between zero and planned production. |

The model assumes the whole batch is made in advance. Unsold packs return no cash in this period. The calculator is distinct from a make-to-order contribution margin calculation. Include all applicable expenses and labour yourself. Two missed sales are an illustrative downside, not a probability estimate. Interest is neither a purchase nor guaranteed revenue.

## Architecture

The app stores one working plan in JavaScript memory. HTML and CSS display it. The calculator evaluates the current inputs. Its decision priority is budget overrun, unavoidable loss, insufficient demand, then potential cost recovery. The language model generates a draft for the selected task. A validator checks the wording before a separate function inserts amounts and business details. A human decides what to edit, copy or save.

| File | Role |
| --- | --- |
| index.html | Ready-to-run bundled application |
| src/shell.html, src/style.css, src/app.js | Interface, language selection, session state, optional speech and exports |
| src/engine.js | Scenario arithmetic, sampling, validation and protected field substitution |
| training/lines.tsv | Original parallel text in three languages |
| training/train.py | Deterministic NumPy training script |
| src/weights.js | Learned parameters and release vocabulary |
| build.py | Bundles all assets with standard Python |
| tests/check.js | Seeded automated generation checks and arithmetic assertions |
| MODEL.md | Technical scope, measured results and limitations |

## Reproduce

Use Node.js 18 or later for the checks. Building requires Python 3.10 or later. Only retraining needs NumPy. Run commands from the directory containing this README.

```sh
node tests/check.js
python3 build.py
```

To retrain from scratch, use a virtual environment with NumPy 2.3.5 and Python 3.12, then rebuild the HTML. On Windows, the Python launcher can replace python3.

```sh
python3 -m pip install numpy==2.3.5
python3 training/train.py
node tests/check.js
python3 build.py
```

## Privacy and limits

- No database, tracking, account or cloud inference. Refreshing clears the working state. Switching pages or languages discards draft edits. A downloaded plan or copied text remains on the device.
- The app asks for a total, with no customer records. Keep private information out of the product and town fields. A speech service may process audio externally. Use text for a fully offline session. Browser language packs, permission and microphone support vary.
- The calculator cannot verify whether the estimates reflect local costs. Charges that the founder leaves out can change the result. The app neither files paperwork nor awards funding or guarantees a mentor.
- For food businesses check [FoSCoS](https://foscos.fssai.gov.in/). Review [Udyam](https://udyamregistration.gov.in/) for MSME registration, [myScheme](https://www.myscheme.gov.in/) for scheme discovery and [WEP](https://wep.gov.in/) for mentoring resources. These links open external services. The app does not send a plan to them.
- The illustrated founder is fictional. The original project materials, code, synthetic training examples and generated cover illustration were prepared with AI assistance. No third-party customer data, downloaded pretrained weights or scraped messages are included.

## Proposed evaluation

Invite 12 consenting founders for a usability session with a local facilitator. Have each founder explain the downside, identify a missing cost and draft one outreach message. Record completion, assistance requested and misunderstanding by language, without collecting contact lists. Stop and revise wording if a founder mistakes interest for a confirmed sale. The pilot is a proposal. No field results are claimed.
