import { ArrowRight, Globe, Code, Video } from 'lucide-react';
import { useEffect, useRef, ReactNode } from 'react';

interface DivisionCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  logoPlaceholder: string;
  logoUrl?: string;
}

function DivisionCard({ title, description, icon, logoPlaceholder, logoUrl }: DivisionCardProps) {
  return (
    <div className="group bg-gradient-to-br from-white/8 to-white/3 backdrop-blur-lg border border-white/15 border-b-0 p-8 rounded-2xl hover:from-white/12 hover:to-white/6 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:shadow-white/10 cursor-pointer overflow-hidden">
      <div className="relative mb-2">
        {logoUrl ? (
          <div className="relative h-32 flex items-center justify-center">
            <img
              src={logoUrl}
              alt={title}
              className="h-32 w-auto object-contain filter drop-shadow-xl group-hover:drop-shadow-2xl transition-all"
            />
          </div>
        ) : (
          <div className="bg-gradient-to-br from-white/15 to-white/5 h-32 rounded-2xl flex items-center justify-center mx-auto group-hover:from-white/25 group-hover:to-white/10 transition-all border border-white/30">
            <div className="text-center">
              <div className="mb-2">{icon}</div>
              <div className="text-xs font-semibold text-gray-300 tracking-wider">{logoPlaceholder}</div>
            </div>
          </div>
        )}
      </div>
      <h3 className="text-xl font-bold text-white mb-2 tracking-tight">{title}</h3>
      <p className="text-gray-300 leading-relaxed text-sm font-light">
        {description}
      </p>
    </div>
  );
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const nodes: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      angle: number;
      radius: number;
    }> = [];

    const nodeCount = 15;
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        angle: Math.random() * Math.PI * 2,
        radius: 40 + Math.random() * 30,
      });
    }

    function drawNode(x: number, y: number, size: number, rotation: number) {
      if (!ctx) return;
      
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-size, -size);
      ctx.lineTo(size, -size);
      ctx.lineTo(size, size);
      ctx.lineTo(-size, size);
      ctx.closePath();
      ctx.stroke();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.7, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function animate() {
      if (!ctx || !canvas) return;

      ctx.fillStyle = 'rgba(0, 0, 0, 1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[j].x - nodes[i].x;
          const dy = nodes[j].y - nodes[i].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 300) {
            ctx.globalAlpha = 1 - distance / 300;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }

      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;
        node.angle += 0.005;

        if (node.x < -50) node.x = canvas.width + 50;
        if (node.x > canvas.width + 50) node.x = -50;
        if (node.y < -50) node.y = canvas.height + 50;
        if (node.y > canvas.height + 50) node.y = -50;

        drawNode(node.x, node.y, 15, node.angle);
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1600")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      />

      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ background: 'transparent' }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <div className="animate-fade-in-down mb-12">
          <img
            src="/WhatsApp Image 2025-04-09 at 9.48.08 PM.jpeg"
            alt="Traydia LLC"
            className="h-20 md:h-28 mx-auto animate-float drop-shadow-xl"
          />
        </div>
        <div className="animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight leading-tight">
            Global Excellence in
            <br />
            <span className="bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">
              Business Solutions
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Traydia LLC delivers world-class BPO, IT development, and media services
            to elevate your business globally
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button className="group bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200 transition-all transform hover:scale-105 flex items-center justify-center gap-2">
              Get in Touch
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all">
              Explore Our Services
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
            <div className="animate-fade-in-up stagger-1">
              <DivisionCard
                title="Traydia BPO"
                description="Customer service, care, and client relations management for global businesses"
                icon={<Globe size={32} className="text-white" />}
                logoPlaceholder="BPO"
                logoUrl="/Traydia bpo logo.JPG"
              />
            </div>

            <div className="animate-fade-in-up stagger-2">
              <DivisionCard
                title="Traydia DevWorks"
                description="Cutting-edge IT and development services to power your digital transformation"
                icon={<Code size={32} className="text-white" />}
                logoPlaceholder="DEV"
                logoUrl="/traydia DevWorks logo (4).png"
              />
            </div>

            <div className="animate-fade-in-up stagger-3">
              <DivisionCard
                title="Traydia MediaWorks"
                description="Professional video editing and graphic design to amplify your brand"
                icon={<Video size={32} className="text-white" />}
                logoPlaceholder="MEDIA"
                logoUrl="/TRAYDIA MEDIA WORKS LOGO  copy.png"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full animate-scroll" />
        </div>
      </div>
    </section>
  );
}
