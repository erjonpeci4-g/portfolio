'use client';
import { useState } from 'react';
import { Credit, Energy, Retail, Scenes } from './Graphs';

const projects = [
  { name: 'Scene classifier', kind: 'Photos', about: 'I trained a model to tell where a photo was taken, in a team of three. Glaciers and mountains were the hard part.', how: 'I used 14,000 photos from the Intel image dataset and retrained EfficientNet-B2, a network that had already learned from over a million photos. The code is a Python notebook using PyTorch.', Graph: Scenes },
  { name: 'Credit default model', kind: 'Banking', about: 'I built a model that predicts who will miss a card payment, in a team of three. The final network is 50 times smaller than the first.', how: 'The data covers 30,000 card customers in Taiwan, from the UCI repository. The model is a small residual neural network, written in Python with PyTorch.', Graph: Credit },
  { name: 'Retail recommender', kind: 'Shopping', about: 'I went through a million rows of shop sales to find out what people buy together.', how: 'The data is Online Retail II from UCI, real orders from a UK online shop. I used the FP-Growth algorithm and wrote the code in Python with PySpark.', Graph: Retail },
  { name: 'Home energy patterns', kind: 'MSc dissertation', about: 'I grouped 5,526 London homes by the time of day they use electricity.', how: 'The data is the public London Smart Meters dataset. I compared four algorithms and went with K-means. The code is in Python, with one script for each step.', Graph: Energy },
];

export default function Projects() {
  const [open, setOpen] = useState(-1);
  return (
    <div>
      {projects.map(({ name, kind, about, how, Graph }, i) => (
        <section key={name} className={`item${open === i ? ' open' : ''}`}>
          <h2>
            <button type="button" aria-expanded={open === i} aria-controls={`p${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
              {name}<span>{kind}</span>
              <svg className="sign" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg>
            </button>
          </h2>
          <div className="roll" id={`p${i}`}><div><p className="about">{about}</p><p className="how">{how}</p><Graph /></div></div>
        </section>
      ))}
    </div>
  );
}
