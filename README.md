# 🗺️ The Marauder's Map — CETKR Edition

> **I solemnly swear that I am up to no good.**

A magical interactive campus map inspired by the Marauder's Map from Harry Potter.

## ✨ Features

- Aged parchment / Marauder's Map themed UI
- CETKR campus buildings, roads and paths
- SVG-based map rendering
- Animated anonymous people markers
- Moving two-foot footprint pairs
- Simulated crowd-density zones
- Dynamic presence counter
- Map opening animation: **I SOLEMNLY SWEAR...**
- Map closing animation: **MISCHIEF MANAGED**
- Hide/show map names
- Interactive map panning and controls

## 🧱 Structure

```text
marauders-map/
├── data/
│   └── osm/
│
├── frontend/
│   ├── assets/
│   │   └── images/
│   ├── index.html
│   ├── style.css
│   └── app.js
│
└─README.md
```

## 🚀 Run

From the project root:

```bash
cd ~/marauders-map
python3 -m http.server 8000 -d frontend
```

Open:

```text
http://localhost:8000
```

## 🛠️ Technology

- HTML5
- CSS3
- JavaScript
- SVG
- OpenStreetMap data

The current map is rendered directly with SVG so the visual style can be controlled like an illustrated parchment map.

## 🔐 Privacy

Privacy is a core design requirement.

The intended system should show **anonymous presence and activity**, not identify people.

The future sensing layer should follow:

```text
Signals
   ↓
Privacy filtering
   ↓
Anonymous counts / approximate zones
   ↓
Crowd visualization
```

The system should not expose:

- MAC addresses
- Device identifiers
- Personal information
- Contact information
- Individual activity histories

The goal is:

> **Know what's happening here, without knowing who someone is.**

## 🔮 Future Architecture

The current prototype uses simulated data.

The planned system is:

```text
Wi-Fi / Bluetooth / permitted location signals
                    ↓
              Privacy Filter
                    ↓
             Anonymous Data
                    ↓
        Position / Density Engine
                    ↓
             Map Visualization
              ↙      ↓       ↘
          People  Footprints  Crowd
```

## 🎭 Experience

### Opening

```text
THE MARAUDER'S MAP

I solemnly swear that I am up to no good.

        [ I SOLEMNLY SWEAR... ]
```

The map then reveals itself.

### Map

The campus becomes a living enchanted map:

- People move around the campus
- Footprints appear
- Crowded areas become more intense
- Buildings and landmarks remain visible

### Closing

```text
        MISCHIEF MANAGED
```

The map fades away.

## 🎯 Hackathon Concept

### What if the Marauder's Map existed in the real world?

The fictional magical map becomes a digital campus map that visualizes the **invisible activity of a place**.

The project deliberately focuses on the experience rather than surveillance:

> **See the activity. Don't identify the person.**

## ⚠️ Current Prototype

This is a hackathon prototype.

Currently:

- People are simulated
- Crowd data is simulated
- Footprints are simulated
- Campus geometry is manually styled in SVG
- Real-time sensing is not connected

The visual layer is intentionally built so these simulated sources can later be replaced by real anonymous data without redesigning the map.

---

**The Marauder's Map — CETKR Edition**

**Mischief Managed.**
