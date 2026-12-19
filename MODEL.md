# Model and data card

## What generates a draft

There are three small feed-forward neural language models, one per language. A model samples one word at a time. Each prediction uses two previous token IDs and the selected task. The models use a 32-unit tanh hidden layer and a softmax distribution over whitespace-delimited tokens.

| Language | Vocabulary including boundaries | Learned parameters |
| --- | ---: | ---: |
| English | 204 | 19,936 |
| Kannada | 137 | 13,504 |
| Hindi | 163 | 16,000 |

Each context adds three vectors from a learned matrix with 2V + 11 rows. A V by 32 output matrix scores the next token. V denotes vocabulary size. Training uses full-batch cross-entropy and Adam for 150 updates with fixed NumPy seeds. Browser inference uses the shipped weights without external services.

## Where generation ends

The system samples complete text segments. A validator accepts a segment only if it exactly matches a line in the authored set for the requested language and task. After ten failed attempts it uses the first approved segment and displays a fallback notice. A draft combines several segments. Variation is therefore deliberately bounded. A simple random selection of approved lines would be a useful baseline in a future user study. This prototype has no evidence that its neural sampler outperforms that baseline.

A neighbour survey has four parts. It introduces the seller, presents the offer, asks for quantity and explains that there is no payment. A shopkeeper gets a question about competitive pricing or margin instead. A mentor gets a business introduction, the figures and a question linked to the current risk. The calculator chooses the risk category. User-entered fields go into placeholders after validation. They never enter the training set. The model does not perform arithmetic, browse websites, read incoming messages, predict market demand or advise on legal eligibility.

## Data and evaluation

The training file contains 31 original parallel examples per language. It includes no user logs or scraped customer conversations. The author-defined allowlist is the training set itself. This is a constrained demonstration and has no held-out language evaluation. The terms “checked” and “approved” refer to a software check against this list. Independent language review remains future work.

A seeded test run with Node.js 24.24.0 produced 360 drafts across three languages, three recipients, four business states and ten trials. The run used fixed fallback text in 19 of 1,320 segments. The test checks the product, price, intended task and allowlist membership. It also tests rounding, inventory caps, budget limits, invalid input and missed sales. The run yielded 98 distinct English drafts, 100 Kannada drafts and 97 Hindi drafts across the test scenarios. These counts measure software behaviour only.

## Limitations

The tiny vocabulary limits tone and variety. Some Hindi examples use feminine grammar for the demo persona. Regional speakers should check dialect, grammatical gender, accessibility and tone before any rollout. Product names supplied in a different language are preserved. Speech recognition and readout are optional browser functions, and may require a network, voice installation or microphone permission. Session edits do not survive reloads. Business inputs may omit expenses or overstate intent. Public links are for self-service verification and may change.
