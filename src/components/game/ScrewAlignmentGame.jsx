import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { RotateCcw, Check } from "lucide-react";

const VERTEBRA_WIDTH = 260;
const VERTEBRA_HEIGHT = 140;
const IDEAL_LEFT = { x: 75, y: 60, angle: -15 };
const IDEAL_RIGHT = { x: 185, y: 60, angle: 15 };

export default function ScrewAlignmentGame({ onComplete }) {
  const canvasRef = useRef(null);
  const [leftScrew, setLeftScrew] = useState({ x: 60, y: 40, angle: -30 });
  const [rightScrew, setRightScrew] = useState({ x: 200, y: 40, angle: 30 });
  const [dragging, setDragging] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);

  const draw = (ctx) => {
    ctx.clearRect(0, 0, 400, 280);
    
    // Draw vertebra body
    ctx.fillStyle = "#f8f0e3";
    ctx.strokeStyle = "#c4a882";
    ctx.lineWidth = 2;
    
    // Main body (rounded rectangle)
    const bx = 70, by = 80, bw = 160, bh = 80;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 12);
    ctx.fill();
    ctx.stroke();
    
    // Pedicles (left and right wing shapes)
    ctx.beginPath();
    ctx.ellipse(55, 105, 30, 20, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    ctx.beginPath();
    ctx.ellipse(245, 105, 30, 20, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Spinous process
    ctx.beginPath();
    ctx.moveTo(150, 160);
    ctx.lineTo(140, 210);
    ctx.lineTo(160, 210);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Pedicle corridors (target zones) - faint dashed
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1;
    
    const drawCorridor = (cx, cy, angle) => {
      const len = 50;
      const rad = (angle * Math.PI) / 180;
      ctx.beginPath();
      ctx.moveTo(cx - Math.cos(rad) * len, cy - Math.sin(rad) * len);
      ctx.lineTo(cx + Math.cos(rad) * len, cy + Math.sin(rad) * len);
      ctx.stroke();
    };
    
    drawCorridor(IDEAL_LEFT.x, IDEAL_LEFT.y + 40, IDEAL_LEFT.angle);
    drawCorridor(IDEAL_RIGHT.x, IDEAL_RIGHT.y + 40, IDEAL_RIGHT.angle);
    
    ctx.setLineDash([]);
    
    // Draw screws
    const drawScrew = (screw, color) => {
      const rad = (screw.angle * Math.PI) / 180;
      const len = 35;
      const endX = screw.x + Math.cos(rad) * len;
      const endY = screw.y + Math.sin(rad) * len;
      
      ctx.strokeStyle = color;
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(screw.x, screw.y);
      ctx.lineTo(endX, endY);
      ctx.stroke();
      
      // Screw head
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(screw.x, screw.y, 6, 0, Math.PI * 2);
      ctx.fill();
      
      // Screw tip
      ctx.beginPath();
      ctx.arc(endX, endY, 3, 0, Math.PI * 2);
      ctx.fill();
    };
    
    drawScrew(leftScrew, "#3b82f6");
    drawScrew(rightScrew, "#8b5cf6");
    
    // Draw ideal positions if submitted
    if (submitted) {
      const drawIdeal = (ideal) => {
        const rad = (ideal.angle * Math.PI) / 180;
        const len = 35;
        ctx.strokeStyle = "#22c55e";
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 3]);
        ctx.beginPath();
        ctx.moveTo(ideal.x, ideal.y);
        ctx.lineTo(ideal.x + Math.cos(rad) * len, ideal.y + Math.sin(rad) * len);
        ctx.stroke();
        ctx.setLineDash([]);
        
        ctx.fillStyle = "#22c55e";
        ctx.beginPath();
        ctx.arc(ideal.x, ideal.y, 4, 0, Math.PI * 2);
        ctx.fill();
      };
      
      drawIdeal(IDEAL_LEFT);
      drawIdeal(IDEAL_RIGHT);
    }
    
    // Labels
    ctx.font = "11px Inter, sans-serif";
    ctx.fillStyle = "#64748b";
    ctx.textAlign = "center";
    ctx.fillText("Left Pedicle", 55, 75);
    ctx.fillText("Right Pedicle", 245, 75);
    ctx.fillText("Vertebral Body", 150, 125);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    draw(ctx);
  }, [leftScrew, rightScrew, submitted]);

  const getCanvasCoords = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const scaleX = 300 / rect.width;
    const scaleY = 240 / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handleMouseDown = (e) => {
    if (submitted) return;
    const { x, y } = getCanvasCoords(e);
    const distLeft = Math.hypot(x - leftScrew.x, y - leftScrew.y);
    const distRight = Math.hypot(x - rightScrew.x, y - rightScrew.y);
    if (distLeft < 20) setDragging("left");
    else if (distRight < 20) setDragging("right");
  };

  const handleMouseMove = (e) => {
    if (!dragging || submitted) return;
    const { x, y } = getCanvasCoords(e);
    const clampX = Math.max(20, Math.min(280, x));
    const clampY = Math.max(20, Math.min(200, y));
    if (dragging === "left") setLeftScrew(prev => ({ ...prev, x: clampX, y: clampY }));
    if (dragging === "right") setRightScrew(prev => ({ ...prev, x: clampX, y: clampY }));
  };

  const handleMouseUp = () => setDragging(null);

  const handleAngle = (screw, delta) => {
    if (submitted) return;
    if (screw === "left") setLeftScrew(prev => ({ ...prev, angle: Math.max(-45, Math.min(45, prev.angle + delta)) }));
    else setRightScrew(prev => ({ ...prev, angle: Math.max(-45, Math.min(45, prev.angle + delta)) }));
  };

  const calcScore = () => {
    const distL = Math.hypot(leftScrew.x - IDEAL_LEFT.x, leftScrew.y - IDEAL_LEFT.y);
    const angleL = Math.abs(leftScrew.angle - IDEAL_LEFT.angle);
    const distR = Math.hypot(rightScrew.x - IDEAL_RIGHT.x, rightScrew.y - IDEAL_RIGHT.y);
    const angleR = Math.abs(rightScrew.angle - IDEAL_RIGHT.angle);
    
    const posScore = Math.max(0, 100 - (distL + distR));
    const angScore = Math.max(0, 100 - (angleL + angleR) * 2);
    return Math.round((posScore + angScore) / 2);
  };

  const handleSubmit = () => {
    const s = calcScore();
    setScore(s);
    setSubmitted(true);
    onComplete(s);
  };

  const handleReset = () => {
    setLeftScrew({ x: 60, y: 40, angle: -30 });
    setRightScrew({ x: 200, y: 40, angle: 30 });
    setSubmitted(false);
    setScore(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-violet-50 to-white rounded-2xl border border-violet-100 shadow-sm p-6"
    >
      <h3 className="text-sm font-semibold text-violet-700 mb-1">🔩 Interactive: Align the Pedicle Screws</h3>
      <p className="text-xs text-slate-500 mb-4">
        Drag the screw heads (blue & purple dots) to position them. Use the angle buttons to rotate. Try to align them with the pedicle corridors!
      </p>
      
      <div className="flex justify-center mb-4">
        <canvas
          ref={canvasRef}
          width={300}
          height={240}
          className="border border-slate-200 rounded-xl bg-white cursor-crosshair w-full max-w-[400px]"
          style={{ touchAction: "none" }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={(e) => { e.preventDefault(); handleMouseDown(e.touches[0]); }}
          onTouchMove={(e) => { e.preventDefault(); handleMouseMove(e.touches[0]); }}
          onTouchEnd={handleMouseUp}
        />
      </div>

      <div className="flex flex-wrap gap-4 justify-center mb-4">
        <div className="flex items-center gap-2 text-xs">
          <span className="w-3 h-3 rounded-full bg-blue-500"></span>
          <span className="text-slate-600">Left Screw</span>
          <Button variant="outline" size="sm" className="h-6 px-2 text-xs" onClick={() => handleAngle("left", -5)} disabled={submitted}>↶</Button>
          <span className="text-slate-500 w-8 text-center">{leftScrew.angle}°</span>
          <Button variant="outline" size="sm" className="h-6 px-2 text-xs" onClick={() => handleAngle("left", 5)} disabled={submitted}>↷</Button>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="w-3 h-3 rounded-full bg-violet-500"></span>
          <span className="text-slate-600">Right Screw</span>
          <Button variant="outline" size="sm" className="h-6 px-2 text-xs" onClick={() => handleAngle("right", -5)} disabled={submitted}>↶</Button>
          <span className="text-slate-500 w-8 text-center">{rightScrew.angle}°</span>
          <Button variant="outline" size="sm" className="h-6 px-2 text-xs" onClick={() => handleAngle("right", 5)} disabled={submitted}>↷</Button>
        </div>
      </div>

      {submitted && score !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`text-center p-4 rounded-xl mb-4 ${
            score >= 70 ? "bg-emerald-50 border border-emerald-200" : "bg-amber-50 border border-amber-200"
          }`}
        >
          <p className="text-lg font-bold">{score >= 70 ? "🎯 Great Alignment!" : "🔧 Room to Improve"}</p>
          <p className="text-sm text-slate-600">Accuracy Score: <span className="font-semibold">{score}%</span></p>
          <p className="text-xs text-slate-500 mt-1">Green dashed lines show the ideal robot-planned trajectories</p>
        </motion.div>
      )}

      <div className="flex justify-center gap-2">
        {!submitted ? (
          <Button onClick={handleSubmit} size="sm" className="bg-violet-600 hover:bg-violet-700 text-white gap-2">
            <Check className="w-3.5 h-3.5" /> Check Alignment
          </Button>
        ) : (
          <Button onClick={handleReset} variant="outline" size="sm" className="gap-2">
            <RotateCcw className="w-3.5 h-3.5" /> Try Again
          </Button>
        )}
      </div>
    </motion.div>
  );
}