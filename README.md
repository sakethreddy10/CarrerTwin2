# CareerCompass: Your AI Career Co-Pilot

**Tagline:** Navigate Your Career with AI-Powered Clarity.

CareerCompass is a modern, AI-powered web application designed to help students and young professionals navigate the complexities of career choices. By providing personalized insights and actionable guidance, it transforms user input into a dynamic and interactive career roadmap.

## Key Features

- **Personalized Career Roadmap**: Generates multiple career path recommendations based on a user's academic background, interests, skills, and personality traits.
- **Mistake-Aware Guidance**: Provides actionable advice to help users overcome self-identified weaknesses like procrastination or lack of confidence.
- **AI Career Simulator**: Allows users to explore "what-if" scenarios by simulating a switch from one career path to another, outlining potential risks and required skills.
- **Interactive Career Chat**: An AI-powered chat agent that offers conversational advice, answers career-related questions, and can even look up potential job titles.
- **Parental Support Guide**: Generates a tailored guide for parents to help them understand and support their child's recommended career path.
- **Responsive & Modern UI**: A clean, professional, and fully responsive user interface built with the latest web technologies.

## Tech Stack

This project is built with a modern and powerful set of technologies:

- **Framework**: **Next.js** (using the App Router)
- **Language**: **TypeScript**
- **UI Components**: **ShadCN/UI**
- **Styling**: **Tailwind CSS**
- **Generative AI**: **Genkit** with the **Google AI (Gemini)** plugin
- **Forms**: **React Hook Form** with **Zod** for schema validation
- **Animations**: **Framer Motion**
- **Icons**: **Lucide React**

## Getting Started

To get this project up and running on your local machine, follow these simple steps.

### Prerequisites

- You need to have [Node.js](https://nodejs.org/en) (v18 or later) and a package manager like `npm` or `yarn` installed.
- You will need a **Google AI (Gemini) API Key** to run the AI features.

### Local Installation

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/your-username/your-repository-name.git
    cd your-repository-name
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Set Up Environment Variables**:
    - Create a new file named `.env.local` in the root of your project.
    - Add your Gemini API key to this file:
      ```
      GEMINI_API_KEY=your_api_key_here
      ```

4.  **Run the Development Server**:
    - You need to run two processes in separate terminals.

    - **Terminal 1: Start the Next.js App**
      ```bash
      npm run dev
      ```
      Your application will be available at [http://localhost:9002](http://localhost:9002).

    - **Terminal 2: Start the Genkit AI Flows**
      ```bash
      npm run genkit:dev
      ```
      This starts the Genkit server that the Next.js app communicates with for all AI functionalities.

You are now all set to explore CareerCompass on your local machine!

```python
import numpy as np
import math
from data_loader import read_data


class Node:
    def __init__(self, attribute):
        self.attribute = attribute
        self.children = []
        self.answer = ""


    def __str__(self):
        return self.attribute


def subtables(data, col, delete):
    dict = {}
    items = np.unique(data[:, col])
    count = np.zeros((items.shape[0], 1), dtype=np.int32)


    for x in range(items.shape[0]):
        for y in range(data.shape[0]):
            if data[y, col] == items[x]:
                count[x] += 1


    for x in range(items.shape[0]):
        dict[items[x]] = np.empty((int(count[x]), data.shape[1]), dtype="|S32")


    count = np.zeros((items.shape[0], 1), dtype=np.int32)


    for y in range(data.shape[0]):
        for x in range(items.shape[0]):
            if data[y, col] == items[x]:
                dict[items[x]][count[x][0]] = data[y]
                count[x][0] += 1


    if delete:
        for x in items:
            dict[x] = np.delete(dict[x], col, 1)


    return items, dict


def entropy(S):
    items = np.unique(S)
    if items.size == 1:
        return 0
    counts = np.zeros((items.shape[0], 1))


    for x in range(items.shape[0]):
        counts[x] = sum(S == items[x]) / (S.size * 1.0)


    sums = 0
    for count in counts:
        if count > 0:
            sums += -1 * count * math.log2(count)


    return sums


def information_gain(data, col):
    total_entropy = entropy(data[:, -1])
    items, dict = subtables(data, col, delete=False)
    weighted_entropy = 0
    total_size = data.shape[0]


    for x in items:
        subset = dict[x]
        weighted_entropy += (subset.shape[0] / total_size) * entropy(subset[:, -1])


    return total_entropy - weighted_entropy


def create_node(data, metadata):
    if (np.unique(data[:, -1])).shape[0] == 1:
        node = Node("")
        node.answer = np.unique(data[:, -1])[0].decode()
        return node


    gains = np.zeros((data.shape[1] - 1, 1))


    for col in range(data.shape[1] - 1):
        gains[col] = information_gain(data, col)


    split = np.argmax(gains)
    node = Node(metadata[split])
    metadata_new = metadata[:split] + metadata[split + 1:]
    items, dict = subtables(data, split, delete=True)


    for x in items:
        child = create_node(dict[x], metadata_new)
        node.children.append((x.decode(), child))


    return node


def print_tree(node, level):
    indent = " " * level
    if node.answer != "":
        print(indent + "-> " + node.answer)
        return
    print(indent + node.attribute)
    for value, child in node.children:
        print(indent + f"[{value}]")
        print_tree(child, level + 1)


def classify(sample, tree, metadata):
    while tree.answer == "":
        attr_index = metadata.index(tree.attribute)
        value = sample[attr_index]
        found = False


        for val, child in tree.children:
            if val == value:
                tree = child
                found = True
                break


        if not found:
            return "Unknown"


    return tree.answer


# --- Main Execution ---
metadata, traindata = read_data("tennis.csv")
data = np.array(traindata, dtype="|S32")
tree = create_node(data, metadata)
print("Decision Tree:")
print_tree(tree, 0)


# Classify a new sample
new_sample = ["sunny", "cool", "normal", "strong"]
result = classify(new_sample, tree, metadata)
print("\nNew Sample:", new_sample)
print("Predicted Class:", result)
```
