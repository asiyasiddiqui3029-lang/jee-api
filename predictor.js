{\rtf1\ansi\ansicpg1252\cocoartf2865
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww28600\viewh14480\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 const percentileData = [\
  \{ percentile: 99.99, avgMarks: 289, rank: 12 \},\
  \{ percentile: 99.5, avgMarks: 245, rank: 550 \},\
  \{ percentile: 99.0, avgMarks: 220, rank: 1000 \},\
  \{ percentile: 97.0, avgMarks: 200, rank: 2000 \},\
  \{ percentile: 95.0, avgMarks: 170, rank: 12000 \},\
  \{ percentile: 90.0, avgMarks: 140, rank: 50000 \},\
  \{ percentile: 80.0, avgMarks: 110, rank: 120000 \},\
  \{ percentile: 70.0, avgMarks: 90, rank: 250000 \},\
  \{ percentile: 50.0, avgMarks: 60, rank: 500000 \},\
  \{ percentile: 10.0, avgMarks: 20, rank: 1100000 \}\
];\
\
function interpolate(x, x1, y1, x2, y2) \{\
  return y1 + ((x - x1) * (y2 - y1)) / (x2 - x1);\
\}\
\
function predictJEE(marks) \{\
  if (marks >= 300) return \{ percentile: 100, rank: 1 \};\
  if (marks <= 0) return \{ percentile: 0, rank: 1100000 \};\
\
  for (let i = 0; i < percentileData.length - 1; i++) \{\
    const current = percentileData[i];\
    const next = percentileData[i + 1];\
\
    if (marks <= current.avgMarks && marks >= next.avgMarks) \{\
      return \{\
        percentile: Number(\
          interpolate(\
            marks,\
            next.avgMarks,\
            next.percentile,\
            current.avgMarks,\
            current.percentile\
          ).toFixed(2)\
        ),\
        rank: Math.round(\
          interpolate(\
            marks,\
            next.avgMarks,\
            next.rank,\
            current.avgMarks,\
            current.rank\
          )\
        )\
      \};\
    \}\
  \}\
\}\
\
module.exports = \{ predictJEE \};\
}