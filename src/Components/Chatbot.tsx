const Chatbot = () => {
  return (
    <div className="bg-red-100 h-screen w-screen flex flex-col">
      {/* Header */}
      <header className="bg-blue-500 text-white p-4 text-center text-2xl font-bold">
        Chatbot Application
      </header>

      {/* Chat Area */}
      <main className="flex-1 flex justify-center items-center">
        <h2 className="text-2xl font-semibold text-gray-700">
          Welcome to Chatbot
        </h2>
      </main>

      {/* Input Area */}
      <div className="p-4 bg-white border-t flex justify-center gap-2">
        <input
          type="text"
          placeholder="Type your message..."
          className="border border-gray-300 rounded-md p-2 w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
          Send
        </button>
      </div>
    </div>
  );
};

export default Chatbot;