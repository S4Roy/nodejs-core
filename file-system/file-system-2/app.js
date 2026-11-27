const fs = require("node:fs/promises");
const path = require("node:path");

// Create a file
const createFile = async (filePath) => {
  try {
    const handle = await fs.open(filePath, "wx");
    await handle.close();
    console.log("A new file was successfully created.");
  } catch (e) {
    if (e.code === "EEXIST") {
      console.error(`The file ${filePath} already exists.`);
    } else {
      console.error("Error creating file:", e.message);
    }
  }
};

// Delete a file
const deleteFile = async (filePath) => {
  try {
    await fs.unlink(filePath);
    console.log("The file was successfully removed.");
  } catch (e) {
    if (e.code === "ENOENT") {
      console.error("No file at this path to remove.");
    } else {
      console.error("Error deleting file:", e.message);
    }
  }
};

// Rename a file
const renameFile = async (oldPath, newPath) => {
  try {
    await fs.rename(oldPath, newPath);
    console.log("The file was successfully renamed.");
  } catch (e) {
    if (e.code === "ENOENT") {
      console.error("The source file does not exist.");
    } else {
      console.error("Error renaming file:", e.message);
    }
  }
};

// Add content to a file
const addToFile = async (filePath, content) => {
  try {
    await fs.appendFile(filePath, content + "\n");
    console.log("Content successfully added to the file.");
  } catch (e) {
    console.error("Error adding content:", e.message);
  }
};

// Main application
(async () => {
  const CREATE_FILE = "create a file";
  const DELETE_FILE = "delete the file";
  const RENAME_FILE = "rename the file";
  const ADD_TO_FILE = "add to the file";

  const commandPath = path.join(__dirname, "command.txt");

  try {
    // Ensure command file exists
    await fs.writeFile(commandPath, "", { flag: "a" });

    const watcher = fs.watch(commandPath);

    console.log("Watching command.txt for changes...");

    for await (const event of watcher) {
      if (event.eventType !== "change") continue;

      try {
        const content = (await fs.readFile(commandPath, "utf8")).trim();

        if (!content) continue;

        const separator = content.indexOf(" ");
        const [command, ...args] = content.split(" ");

        // Create: create a file filename.txt
        if (content.startsWith(CREATE_FILE + " ")) {
          const filePath = content.slice(CREATE_FILE.length).trim();
          await createFile(filePath);
        }

        // Delete: delete the file filename.txt
        else if (content.startsWith(DELETE_FILE + " ")) {
          const filePath = content.slice(DELETE_FILE.length).trim();
          await deleteFile(filePath);
        }

        // Rename: rename the file old.txt to new.txt
        else if (content.startsWith(RENAME_FILE + " ")) {
          const value = content.slice(RENAME_FILE.length).trim();
          const parts = value.split(" to ");

          if (parts.length === 2) {
            await renameFile(parts[0].trim(), parts[1].trim());
          } else {
            console.error("Invalid rename command.");
          }
        }

        // Append: add to the file filename.txt: content
        else if (content.startsWith(ADD_TO_FILE + " ")) {
          const value = content.slice(ADD_TO_FILE.length).trim();
          const colonIndex = value.indexOf(":");

          if (colonIndex !== -1) {
            const filePath = value.slice(0, colonIndex).trim();
            const text = value.slice(colonIndex + 1).trim();

            await addToFile(filePath, text);
          } else {
            console.error("Invalid append command.");
          }
        } else {
          console.error("Unknown command:", content);
        }
      } catch (e) {
        console.error("Command processing error:", e.message);
      }
    }
  } catch (e) {
    console.error("Watcher error:", e.message);
  }
})();
