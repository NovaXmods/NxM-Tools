# **App Name**: RE:Flex

## Core Features:

- Auto Hooking: Automatically hook functions within the target library (il2cpp.so). Also supports method hooking for Unity engine games.
- Tracer: Trace function calls and memory access within the target application.
- Enum Generation: Generate enums from the target library to aid in reverse engineering.
- Server-Side RVA Trigger: Trigger specific functions or events within the application based on server-side Remote Virtual Address (RVA) triggers.
- Modification Methods: Implement and apply various code modification methods with the ability to choose 'tepat sasaran' (precise) targets. Includes anti-forclose measures when injecting smali code at launch.
- Injection: Inject custom code into the target application, supporting floating injection for Android games and built in AIDE cmods (SDK 29 version). Supports C++ code. Implements advanced anti-detection techniques to evade Unity game scans, enabling users to create unique cheat patterns with a high level of sophistication. Compatible in sdk 19-34.04.
- Code Generation Tool: Given a function signature and a plain English description of the desired behavior, use AI to generate an appropriate code body. This tool will assist in creating sophisticated and unique cheat patterns.
- AI Cheat Agent: Automatically identifies and injects optimal cheat methods into the target application using an AI LLM agent. The AI agent acts as an autonomous 'cheat' method, continuously adapting to the game's environment.

## Style Guidelines:

- Primary color: Deep teal (#008080) to evoke a sense of depth, focus, and technological sophistication.
- Background color: Dark gray (#222222) to minimize distractions and highlight code elements.
- Accent color: Electric lime (#32CD32) for highlighting important actions and injected code.
- Body and headline font: 'Space Grotesk', sans-serif, with 'Source Code Pro', monospace, for code snippets
- Use minimalist icons representing reverse engineering concepts.
- Use a modular layout to allow users to organize tools
- Subtle animations on data flow and trigger events to avoid overwhelming users.