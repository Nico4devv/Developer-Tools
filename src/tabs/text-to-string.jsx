import { useState } from "react";

export default function TextToString() {
    const [pythonOutputText, setPythonOutputText] = useState("");
    const [jsOutputText, setJsOutputText] = useState("");
    const [pythonVariable, setPythonVariable] = useState("");
    const [jsVariable, setJsVariable] = useState("");
    const [copy, setCopy] = useState(false);
    const [copyType, setCopyType] = useState(null);
    const [activeTab, setActiveTab] = useState("js");

    function copyToClipboard(type) {
      let textToCopy = "";
      if (type === "python") {
        textToCopy = pythonVariable !== "" ? `${pythonVariable} = ${pythonOutputText}` : pythonOutputText;
      } else {
        textToCopy = jsVariable !== "" ? `${jsVariable} = ${jsOutputText}` : jsOutputText;
      }
      navigator.clipboard.writeText(textToCopy);
      setCopyType(type);
      setCopy(true);
      setTimeout(() => setCopy(false), 2000);
    }

    function changePythonOutput(inputText) {
        const escapedText = inputText
            .replace(/\\/g, "\\\\")
            .replace(/"/g, '\\"')
            .replace(/\r?\n/g, "\\n");
        setPythonOutputText(`"${escapedText}"`);
    }

    function changeJsOutput(inputText) {
        const escapedText = inputText
            .replace(/\\/g, "\\\\")
            .replace(/"/g, '\\"')
            .replace(/\r?\n/g, "\\n");
        setJsOutputText(`"${escapedText}"`);
    }

  return (
    <>
      <div className="flex gap-0 mb-6 border-b-2 border-gray-300 dark:border-gray-700">
        <button
          onClick={() => setActiveTab("js")}
          className={`px-6 py-3 text-lg font-semibold transition-all ${
            activeTab === "js"
              ? "text-blue-500 dark:text-blue-300 border-b-4 border-blue-500 dark:border-blue-300 -mb-2"
              : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
          }`}
        >
          Text to JavaScript String
        </button>
        <button
          onClick={() => setActiveTab("python")}
          className={`px-6 py-3 text-lg font-semibold transition-all ${
            activeTab === "python"
              ? "text-blue-500 dark:text-blue-300 border-b-4 border-blue-500 dark:border-blue-300 -mb-2"
              : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
          }`}
        >
          Text to Python String
        </button>
      </div>

      {activeTab === "js" && (
      <div>
        <h2 className="text-2xl text-blue-500 dark:text-blue-300 font-semibold mb-2">Text to Javascript String Converter</h2>
        <p className="text-blue-400 dark:text-blue-200 mb-4">Convert your text with multiple lines into a properly escaped javascript string.</p>
        <input type="text" value={jsVariable} onChange={(e) => setJsVariable(e.target.value)} placeholder="Variable Name (optional)" className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md mb-4 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100" />
        <textarea
          className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded-sm bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
          rows="4"
          placeholder="Paste your text here..."
          onChange={(e) => changeJsOutput(e.target.value)}
        />
        <div className="flex justify-center items-center mt-4 gap-4">
          <div
            className="
              overflow-x-auto
              [&::-webkit-scrollbar]:h-2
              [&::-webkit-scrollbar]:rounded-b-sm
              [&::-webkit-scrollbar-thumb]:bg-gray-400 dark:[&::-webkit-scrollbar-thumb]:bg-gray-700
              [&::-webkit-scrollbar-track]:bg-gray-300 dark:[&::-webkit-scrollbar-track]:bg-gray-800
              [&::-webkit-scrollbar-thumb:hover]:bg-gray-500 dark:[&::-webkit-scrollbar-thumb:hover]:bg-gray-600
              max-w-140
              md:min-w-140
            "
          >
            <h3 className="text-lg font-semibold dark:text-gray-100">Converted Output:</h3>
            {(jsOutputText && (
              <pre
                className="bg-gray-100 dark:bg-gray-800 p-2 border dark:text-white border-gray-300 dark:border-gray-700 rounded-t-md [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:rounded-b-sm [&::-webkit-scrollbar-thumb]:bg-gray-400 dark:[&::-webkit-scrollbar-thumb]:bg-gray-700 [&::-webkit-scrollbar-track]:bg-gray-300 dark:[&::-webkit-scrollbar-track]:bg-gray-800"
                style={{ width: "100%", overflowX: "scroll"}}
              >
                {jsVariable &&  <span>{jsVariable} = </span>}
                {jsOutputText}
              </pre>
            ))}
            {(!jsOutputText && (
              <pre
                className="bg-gray-100 dark:bg-gray-800 p-2 border dark:text-white border-gray-300 dark:border-gray-700 rounded-t-md [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:rounded-b-sm [&::-webkit-scrollbar-thumb]:bg-gray-400 dark:[&::-webkit-scrollbar-thumb]:bg-gray-700 [&::-webkit-scrollbar-track]:bg-gray-300 dark:[&::-webkit-scrollbar-track]:bg-gray-800"
                style={{ width: "100%", overflowX: "scroll"}}
              >
                {jsVariable && <span>{jsVariable} = </span>}
                <span>""</span>
              </pre>
            ))}
          </div>
          <button className={`flex-shrink-0 mt-6 border dark:text-white ${copyType !== "js" ? "bg-blue-100 dark:bg-blue-950 border-blue-200 dark:border-blue-900 hover:bg-blue-200 dark:hover:bg-blue-900 hover:border-blue-300 dark:hover:border-blue-700" : "bg-green-100 dark:bg-green-900 border-green-200 dark:border-green-900 hover:bg-green-200 dark:hover:bg-green-800 hover:border-green-300 dark:hover:border-green-700"} duration-100 p-2 cursor-pointer rounded-lg`} onClick={() => copyToClipboard("js")}>
            <i className={`${copyType !== "js" ? "bi bi-clipboard" : "bi bi-check"}`}></i>
          </button>
        </div>
      </div>
      )}

      {/* Python Tab */}
      {activeTab === "python" && (
      <div>
        <h2 className="text-2xl text-blue-500 dark:text-blue-300 font-semibold mb-2">Text to Python String Converter</h2>
        <p className="text-blue-400 dark:text-blue-200 mb-4">Convert your text with multiple lines into a properly escaped Python string.</p>
        <input type="text" value={pythonVariable} onChange={(e) => setPythonVariable(e.target.value)} placeholder="Variable Name (optional)" className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md mb-4 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100" />
        <textarea
          className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded-sm bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
          rows="4"
          placeholder="Paste your text here..."
          onChange={(e) => changePythonOutput(e.target.value)}
        />
        <div className="flex justify-center items-center mt-4 gap-4">
          <div
            className="
              overflow-x-auto
              [&::-webkit-scrollbar]:h-2
              [&::-webkit-scrollbar]:rounded-b-sm
              [&::-webkit-scrollbar-thumb]:bg-gray-400 dark:[&::-webkit-scrollbar-thumb]:bg-gray-700
              [&::-webkit-scrollbar-track]:bg-gray-300 dark:[&::-webkit-scrollbar-track]:bg-gray-800
              [&::-webkit-scrollbar-thumb:hover]:bg-gray-500 dark:[&::-webkit-scrollbar-thumb:hover]:bg-gray-600
              max-w-140
              md:min-w-140
            "
          >
            <h3 className="text-lg font-semibold dark:text-gray-100">Converted Output:</h3>
            {(pythonOutputText && (
              <pre
                className="bg-gray-100 dark:bg-gray-800 p-2 border dark:text-white border-gray-300 dark:border-gray-700 rounded-t-md [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:rounded-b-sm [&::-webkit-scrollbar-thumb]:bg-gray-400 dark:[&::-webkit-scrollbar-thumb]:bg-gray-700 [&::-webkit-scrollbar-track]:bg-gray-300 dark:[&::-webkit-scrollbar-track]:bg-gray-800"
                style={{ width: "100%", overflowX: "scroll"}}
              >
                {pythonVariable &&  <span>{pythonVariable} = </span>}
                {pythonOutputText}
              </pre>
            ))}
            {(!pythonOutputText && (
              <pre
                className="bg-gray-100 dark:bg-gray-800 p-2 border dark:text-white border-gray-300 dark:border-gray-700 rounded-t-md [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:rounded-b-sm [&::-webkit-scrollbar-thumb]:bg-gray-400 dark:[&::-webkit-scrollbar-thumb]:bg-gray-700 [&::-webkit-scrollbar-track]:bg-gray-300 dark:[&::-webkit-scrollbar-track]:bg-gray-800"
                style={{ width: "100%", overflowX: "scroll"}}
              >
                {pythonVariable && <span>{pythonVariable} = </span>}
                <span>""</span>
              </pre>
            ))}
          </div>
          <button className={`flex-shrink-0 mt-6 border dark:text-white ${copyType !== "python" ? "bg-blue-100 dark:bg-blue-950 border-blue-200 dark:border-blue-900 hover:bg-blue-200 dark:hover:bg-blue-900 hover:border-blue-300 dark:hover:border-blue-700" : "bg-green-100 dark:bg-green-900 border-green-200 dark:border-green-900 hover:bg-green-200 dark:hover:bg-green-800 hover:border-green-300 dark:hover:border-green-700"} duration-100 p-2 cursor-pointer rounded-lg`} onClick={() => copyToClipboard("python")}>
            <i className={`${copyType !== "python" ? "bi bi-clipboard" : "bi bi-check"}`}></i>
          </button>
        </div>
      </div>
      )}
    </>
  );
}