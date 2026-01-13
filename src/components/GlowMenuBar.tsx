import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const GlowMenuBar: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  
  // 全屏主题切换
  const toggleFullscreenTheme = () => {
    setIsDarkMode(prev => {
      const newMode = !prev;
      
      // 应用全屏明暗效果
      if (newMode) {
        // 切换到暗色模式
        document.documentElement.classList.add('dark-mode');
        document.body.classList.add('dark-mode');
        
        // 全屏遮罩动画
        if (overlayRef.current) {
          gsap.to(overlayRef.current, {
            opacity: 0.8,
            duration: 1.2,
            ease: 'power2.inOut'
          });
        }
      } else {
        // 切换到亮色模式
        document.documentElement.classList.remove('dark-mode');
        document.body.classList.remove('dark-mode');
        
        // 全屏遮罩动画
        if (overlayRef.current) {
          gsap.to(overlayRef.current, {
            opacity: 0,
            duration: 1.2,
            ease: 'power2.inOut'
          });
        }
      }
      
      // 保存主题设置
      localStorage.setItem('darkMode', newMode ? 'true' : 'false');
      
      return newMode;
    });
  };
  
  // 组件挂载时初始化
  useEffect(() => {
    // 初始化主题
    const savedTheme = localStorage.getItem('darkMode');
    if (savedTheme === 'true') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark-mode');
      document.body.classList.add('dark-mode');
      if (overlayRef.current) {
        gsap.set(overlayRef.current, { opacity: 0.8 });
      }
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark-mode');
      document.body.classList.remove('dark-mode');
      if (overlayRef.current) {
        gsap.set(overlayRef.current, { opacity: 0 });
      }
    }
  }, []);
  
  return (
    <nav className="glow-menu-bar">
      {/* 全屏明暗遮罩层 - 增强版 */}
      <div 
        className={`fullscreen-theme-overlay ${isDarkMode ? 'active' : ''}`}
        ref={overlayRef}
      >
        <div className="overlay-gradient"></div>
      </div>
      
      {/* 左上角主题切换按钮 */}
      <div className="top-left-theme-toggle" onClick={toggleFullscreenTheme}>
        <div className="theme-control-wrapper">
          <div className={`theme-indicator ${isDarkMode ? 'active' : ''}`}>
            <div className="theme-switch">
              <div className="switch-track"></div>
              <div className={`switch-thumb ${isDarkMode ? 'active' : ''}`}></div>
            </div>
          </div>
          <div className="theme-icons">
            <div className={`theme-icon sun ${!isDarkMode ? 'active' : ''}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            </div>
            <div className={`theme-icon moon ${isDarkMode ? 'active' : ''}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default GlowMenuBar;
