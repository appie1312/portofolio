import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './IntroAnimation.css';

function IntroName({ className, nameRef, firstNameRef, lineBreakRef, lastNameRef, cursorRef }) {
    return (
        <h1 ref={nameRef} className={className}>
            <span ref={firstNameRef}></span>
            <br ref={lineBreakRef} />
            <span ref={lastNameRef}></span>
            <span ref={cursorRef} className="intro-type-cursor" aria-hidden="true"></span>
        </h1>
    );
}

function IntroAnimation({ onComplete }) {
    const [isVisible, setIsVisible] = useState(true);
    const overlayRef = useRef(null);
    const eraseCanvasRef = useRef(null);
    const eraseStrokeRef = useRef(null);
    const introNameRef = useRef(null);
    const firstNameRef = useRef(null);
    const lineBreakRef = useRef(null);
    const lastNameRef = useRef(null);
    const cursorRef = useRef(null);

    useLayoutEffect(() => {
        const overlay = overlayRef.current;
        const homepageName = document.querySelector('.hero-name');
        const introName = introNameRef.current;
        const firstName = firstNameRef.current;
        const lineBreak = lineBreakRef.current;
        const lastName = lastNameRef.current;
        const cursor = cursorRef.current;
        const navbar = document.querySelector('.site-header');
        const heroLabel = document.querySelector('.hero-label');
        const heroSection = document.querySelector('.hero-section');
        const homePage = document.querySelector('.home-page');
        const eraseCanvas = eraseCanvasRef.current;
        const eraseStroke = eraseStrokeRef.current;
        const homepageElements = gsap.utils.toArray([
            '.hero-visual-inline',
            '.hero-title',
            '.hero-intro',
            '.hero-actions',
            '.hero-facts',
            '.hero-visual-column',
            '.site-footer',
        ]);

        if (!overlay || !eraseCanvas || !eraseStroke || !homepageName || !introName || !firstName || !lineBreak || !lastName || !cursor || !navbar || !heroLabel || !heroSection || !homePage || homepageElements.length === 0) {
            return undefined;
        }

        const scrollY = window.scrollY;
        const preventScroll = (event) => event.preventDefault();
        const preventScrollKeys = (event) => {
            if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) {
                event.preventDefault();
            }
        };

        window.addEventListener('wheel', preventScroll, { passive: false });
        window.addEventListener('touchmove', preventScroll, { passive: false });
        window.addEventListener('keydown', preventScrollKeys);
        homepageName.classList.add('hero-name-during-intro');

        const homepageBox = homepageName.getBoundingClientRect();
        const homepageStyle = getComputedStyle(homepageName);
        const finalNameStyles = {
            top: homepageBox.top,
            left: homepageBox.left,
            width: homepageBox.width,
            height: homepageBox.height,
            fontSize: homepageStyle.fontSize,
            lineHeight: homepageStyle.lineHeight,
            letterSpacing: homepageStyle.letterSpacing,
            textAlign: 'left',
            transformOrigin: 'top left',
        };
        const targetFontSize = Number.parseFloat(homepageStyle.fontSize);
        const introFontSize = Math.min(window.innerWidth * 0.09, 128);
        const startScale = Math.max(1, introFontSize / targetFontSize);
        const startX = window.innerWidth / 2 - (homepageBox.left + homepageBox.width * startScale / 2);
        const startY = window.innerHeight / 2 - (homepageBox.top + homepageBox.height * startScale / 2);

        const finishIntro = () => {
            homePage.classList.add('intro-gsap-complete');
            homepageName.classList.remove('hero-name-during-intro');
            overlay.classList.add('intro-overlay-complete');
            window.scrollTo(0, scrollY);
            window.removeEventListener('wheel', preventScroll);
            window.removeEventListener('touchmove', preventScroll);
            window.removeEventListener('keydown', preventScrollKeys);
            setIsVisible(false);
            onComplete?.();

            // React verwijdert eerst intro-hidden; daarna krijgt CSS weer controle over scrollen.
            requestAnimationFrame(() => {
                gsap.set(navbar, { clearProps: 'opacity,visibility,transform' });
            });
        };

        let removeResizeListener = () => {};

        const context = gsap.context(() => {
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                finishIntro();
                return;
            }

            const eraseProgress = { value: 0 };
            const typingProgress = { value: 0 };
            const firstNameText = 'Abdulkadir';
            const lastNameText = 'Abdalla';
            const characterCount = firstNameText.length + lastNameText.length;
            let strokeLength = 0;

            const updateTypedName = () => {
                const visibleCharacters = Math.round(typingProgress.value);
                firstName.textContent = firstNameText.slice(0, Math.min(visibleCharacters, firstNameText.length));
                lineBreak.style.display = visibleCharacters > firstNameText.length ? '' : 'none';
                lastName.textContent = lastNameText.slice(0, Math.max(0, visibleCharacters - firstNameText.length));
            };

            const updateEraseGeometry = () => {
                const width = overlay.clientWidth;
                const height = overlay.clientHeight;
                const screenDiagonal = Math.hypot(width, height);
                const brushWidth = screenDiagonal * 1.05;
                const brushRadius = brushWidth / 2;
                const brushStartX = -brushRadius;
                const brushStartY = -brushRadius;
                const brushEndX = width + brushRadius;
                const brushEndY = height + brushRadius;

                strokeLength = Math.hypot(brushEndX - brushStartX, brushEndY - brushStartY);
                eraseCanvas.setAttribute('viewBox', `0 0 ${width} ${height}`);
                eraseStroke.setAttribute('x1', brushStartX);
                eraseStroke.setAttribute('y1', brushStartY);
                eraseStroke.setAttribute('x2', brushEndX);
                eraseStroke.setAttribute('y2', brushEndY);
                eraseStroke.setAttribute('stroke-width', brushWidth);
                eraseStroke.style.strokeDasharray = strokeLength;
                eraseStroke.style.strokeDashoffset = strokeLength * (1 - eraseProgress.value);
            };

            updateEraseGeometry();
            updateTypedName();
            window.addEventListener('resize', updateEraseGeometry);
            removeResizeListener = () => window.removeEventListener('resize', updateEraseGeometry);
            gsap.set(homepageElements, { autoAlpha: 0, y: 24, animation: 'none' });
            gsap.set(heroLabel, { autoAlpha: 0, y: 20, animation: 'none' });
            gsap.set(navbar, { autoAlpha: 0, yPercent: -115 });
            gsap.set(heroSection, {
                '--hero-glow-opacity': 0,
                '--hero-glow-y': '24px',
            });
            gsap.set(introName, {
                ...finalNameStyles,
                autoAlpha: 0,
                x: startX,
                y: startY,
                scale: startScale,
                color: '#ffffff',
            });

            const timeline = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
            timeline
                .to(introName, { autoAlpha: 1, duration: 0.12, ease: 'power1.out' }, 0.08)
                .to(typingProgress, {
                    value: characterCount,
                    duration: 0.72,
                    ease: 'none',
                    snap: { value: 1 },
                    onUpdate: updateTypedName,
                }, 0.12)
                .set(cursor, {
                    animation: 'introCursorBlink 0.55s steps(1, end) infinite',
                    opacity: 1,
                }, 0.84)
                .to(cursor, {
                    animation: 'none',
                    opacity: 1,
                    borderRadius: '999px',
                    duration: 0.16,
                    ease: 'power2.out',
                }, 1.22)
                .to(cursor, {
                    height: '0.16em',
                    borderRadius: '999px',
                    duration: 0.26,
                    ease: 'power3.inOut',
                }, 1.36)
                .to(cursor, {
                    width: '0.16em',
                    marginLeft: '0.04em',
                    backgroundColor: '#c8553d',
                    opacity: 1,
                    duration: 0.16,
                    ease: 'power2.inOut',
                }, 1.44)
                .to(eraseProgress, {
                    value: 1,
                    duration: 0.7,
                    ease: 'none',
                    onUpdate: () => {
                        eraseStroke.style.strokeDashoffset = strokeLength * (1 - eraseProgress.value);
                    },
                }, 1.22)
                .to(introName, {
                    color: homepageStyle.color,
                    duration: 0.22,
                    ease: 'power1.out',
                }, 1.46)
                .call(() => {
                    const currentBox = introName.getBoundingClientRect();
                    const targetBox = homepageName.getBoundingClientRect();
                    const targetStyle = getComputedStyle(homepageName);

                    // Meet de hero opnieuw en behoud tegelijk de huidige positie van de kopie.
                    gsap.set(introName, {
                        top: targetBox.top,
                        left: targetBox.left,
                        width: targetBox.width,
                        height: targetBox.height,
                        fontSize: targetStyle.fontSize,
                        lineHeight: targetStyle.lineHeight,
                        letterSpacing: targetStyle.letterSpacing,
                        x: 0,
                        y: 0,
                        scale: 1,
                    });

                    const alignedBox = introName.getBoundingClientRect();
                    gsap.set(introName, {
                        x: currentBox.left - alignedBox.left,
                        y: currentBox.top - alignedBox.top,
                        scaleX: currentBox.width / alignedBox.width,
                        scaleY: currentBox.height / alignedBox.height,
                    });
                }, [], 1.72)
                .to(introName, {
                    x: 0,
                    y: 0,
                    scaleX: 1,
                    scaleY: 1,
                    duration: 0.32,
                    ease: 'power3.inOut',
                }, 1.72)
                // Houd de kopie nog twee frames boven de echte titel tijdens de overdracht.
                .call(() => {
                    // Blokkeer de normale fadeUp voordat de echte naam zichtbaar wordt.
                    homePage.classList.add('intro-gsap-complete');
                    homepageName.classList.remove('hero-name-during-intro');
                    gsap.set(overlay, {
                        backgroundColor: 'transparent',
                        pointerEvents: 'none',
                    });
                    gsap.set(eraseCanvas, { display: 'none' });

                    requestAnimationFrame(() => {
                        requestAnimationFrame(() => {
                            gsap.set(introName, { visibility: 'hidden' });
                        });
                    });
                }, [], 2.04)
                .fromTo(navbar, {
                    autoAlpha: 0,
                    yPercent: -115,
                }, {
                    autoAlpha: 1,
                    yPercent: 0,
                    duration: 0.3,
                    ease: 'power3.inOut',
                }, 2.08)
                .to(heroSection, {
                    '--hero-glow-opacity': 1,
                    '--hero-glow-y': '0px',
                    duration: 0.55,
                    ease: 'power2.out',
                }, 2.02)
                .to(heroLabel, {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.45,
                    ease: 'power2.out',
                }, 2.05)
                .to(homepageElements, {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.45,
                    ease: 'power2.out',
                    stagger: 0.025,
                }, 2.07)
                .call(() => {
                    removeResizeListener();
                    finishIntro();
                });
        }, overlay);

        return () => {
            removeResizeListener();
            context.revert();
            homepageName.classList.remove('hero-name-during-intro');
            window.scrollTo(0, scrollY);
            window.removeEventListener('wheel', preventScroll);
            window.removeEventListener('touchmove', preventScroll);
            window.removeEventListener('keydown', preventScrollKeys);
        };
    }, [onComplete]);

    if (!isVisible) return null;

    return (
        <div ref={overlayRef} className="intro-overlay" aria-hidden="true">
            <IntroName
                className="intro-name"
                nameRef={introNameRef}
                firstNameRef={firstNameRef}
                lineBreakRef={lineBreakRef}
                lastNameRef={lastNameRef}
                cursorRef={cursorRef}
            />

            <svg ref={eraseCanvasRef} className="erase-canvas" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                <line ref={eraseStrokeRef} className="erase-stroke" />
            </svg>
        </div>
    );
}

export default IntroAnimation;
