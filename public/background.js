/* global chrome */

chrome.tabs.onUpdated.addListener(
  async (tabId, changeInfo, tab) => {

    // Wait until page fully loads
    if (changeInfo.status !== "complete") {
      return;
    }

    // Ignore invalid pages
    if (
      !tab.url ||
      tab.url.startsWith("chrome://") ||
      tab.url.startsWith("edge://")
    ) {
      return;
    }

    try {

      // Inject script to extract page content
      const results =
        await chrome.scripting.executeScript({
          target: { tabId },

          func: () => {
            return {
              title: document.title,
              url: location.href,
              content:
                document.body.innerText.slice(0, 3000)
            };
          }
        });

      const pageData = results[0].result;

      console.log("Tracking:", pageData);

      // Send to backend
      await fetch("http://127.0.0.1:8000/save", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(pageData)

      });

    } catch (err) {

      console.error(err);

    }

  }
);