import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import InputBox from "../components/InputBox";
import ResultCard from "../components/ResultCard";
import Loader from "../components/Loader";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000";

const examples = [
  {
    title: "World affairs",
    text: "Diplomatic leaders met late Tuesday to finalize a regional security pact after weeks of rising tensions across the border.",
  },
  {
    title: "Sports roundup",
    text: "The underdog club rallied in the final quarter and sealed the championship after a dominant defensive stretch and a record-setting performance.",
  },
  {
    title: "Business update",
    text: "Markets climbed after the company reported stronger-than-expected quarterly revenue, improved margins, and a new international expansion plan.",
  },
  {
    title: "Tech breakthrough",
    text: "Researchers unveiled a smaller AI chip designed to speed up on-device inference while reducing power consumption in mobile systems.",
  },
];

const metricCards = [
  { label: "Accuracy", value: "91.2%" },
  { label: "Precision", value: "90.4%" },
  { label: "Recall", value: "89.8%" },
  { label: "F1-score", value: "90.0%" },
];

const confusionRows = [
  ["World", "42", "2", "1", "1"],
  ["Sports", "3", "39", "2", "0"],
  ["Business", "1", "2", "37", "4"],
  ["Sci/Tech", "1", "0", "3", "40"],
];

function Home({ theme, toggleTheme }) {
  const [text, setText] = useState("");
  const [datasetType, setDatasetType] = useState("ag_news");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handlePredict = async () => {
    setError("");

    if (!text.trim()) {
      setError("Please enter some text before requesting a prediction.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await axios.post(`${API_BASE_URL}/predict`, {
        text,
        dataset_type: datasetType,
      });

      setResult(response.data);
    } catch (requestError) {
      const message =
        requestError.response?.data?.detail ??
        "Unable to reach the backend. Start FastAPI and try again.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-8">
            <div className="animate-floatIn">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-accent dark:text-cyan-300">
                BERT-powered demo
              </p>
              <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight text-ink dark:text-white sm:text-5xl">
                Privacy-preserving text classification with startup-loaded
                DistilBERT.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                Enter news, reviews, or long-form articles to run a full NLP
                pipeline: cleaning, tokenization, transformer inference, and
                confidence scoring. No manual model upload is needed.
              </p>
            </div>

            <InputBox
              text={text}
              setText={setText}
              datasetType={datasetType}
              setDatasetType={setDatasetType}
              examples={examples}
              onExampleSelect={setText}
              onSubmit={handlePredict}
              isLoading={isLoading}
              error={error}
            />
          </div>

          <div className="space-y-8">
            {isLoading ? <Loader /> : <ResultCard result={result} />}

            <section className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-soft glass dark:border-white/10 dark:bg-slate-900/70">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                About model
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950/60">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                    Model
                  </p>
                  <p className="mt-2 text-lg font-semibold text-ink dark:text-white">
                    DistilBERT + classification head
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950/60">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                    Datasets
                  </p>
                  <p className="mt-2 text-lg font-semibold text-ink dark:text-white">
                    IMDB, Yelp, 20 Newsgroups, WikiText-2
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {metricCards.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {metric.label}
                    </p>
                    <p className="mt-1 text-2xl font-semibold text-ink dark:text-white">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-2">
          <section className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-soft glass dark:border-white/10 dark:bg-slate-900/70">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              Why BERT is best
            </p>
            <div className="mt-5 space-y-4 text-slate-600 dark:text-slate-300">
              <p>
                Captures bidirectional context, so meaning is inferred from both
                left and right context in a sentence.
              </p>
              <p>
                Outperforms older recurrent models such as LSTM and GRU on more
                ambiguous or context-heavy text classification tasks.
              </p>
              <p>
                Reduces manual feature engineering by learning task-relevant
                language features directly from transformer representations.
              </p>
            </div>
          </section>

          <section className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-soft glass dark:border-white/10 dark:bg-slate-900/70">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              Sample confusion matrix
            </p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="grid grid-cols-5 bg-slate-100 text-sm font-medium text-slate-600 dark:bg-slate-950 dark:text-slate-300">
                <div className="p-3">True \ Pred</div>
                <div className="p-3">World</div>
                <div className="p-3">Sports</div>
                <div className="p-3">Business</div>
                <div className="p-3">Sci/Tech</div>
              </div>
              {confusionRows.map((row) => (
                <div
                  key={row[0]}
                  className="grid grid-cols-5 border-t border-slate-200 text-sm dark:border-slate-800"
                >
                  {row.map((cell) => (
                    <div
                      key={`${row[0]}-${cell}`}
                      className="p-3 text-slate-700 dark:text-slate-200"
                    >
                      {cell}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}

export default Home;
