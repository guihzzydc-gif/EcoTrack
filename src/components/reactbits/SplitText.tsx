import { motion, useInView, useAnimation, Variants } from 'framer-motion';
import { useEffect, useRef } from 'react';

type SplitTextProps = {
    children: string;
    className?: string;
    delay?: number;
    animationFrom?: { opacity: number; y: number };
    animationTo?: { opacity: number; y: number };
    threshold?: number;
    rootMargin?: string;
    textAlign?: 'left' | 'center' | 'right' | 'justify';
};

const defaultAnimationFrom = {
    opacity: 0,
    y: 40,
};

const defaultAnimationTo = {
    opacity: 1,
    y: 0,
};

const SplitText = ({
    children,
    className = '',
    delay = 0,
    animationFrom = defaultAnimationFrom,
    animationTo = defaultAnimationTo,
    threshold = 0.1,
    rootMargin = '-50px',
    textAlign = 'center',
}: SplitTextProps) => {
    const controls = useAnimation();
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: threshold, margin: rootMargin });

    useEffect(() => {
        if (inView) {
            controls.start('visible');
        }
    }, [controls, inView]);

    const words = children.split(' ');

    const container: Variants = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: delay * i },
        }),
    };

    const child: Variants = {
        visible: {
            opacity: animationTo.opacity,
            y: animationTo.y,
            transition: {
                type: 'spring',
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: animationFrom.opacity,
            y: animationFrom.y,
        },
    };

    return (
        <motion.div
            ref={ref}
            className={`overflow-hidden ${className}`}
            initial="hidden"
            animate={controls}
            variants={container}
            style={{ textAlign, display: 'inline-block' }}
        >
            {words.map((word, i) => (
                <motion.span
                    key={i}
                    variants={child}
                    style={{ display: 'inline-block', marginRight: '0.25em', whiteSpace: 'nowrap' }}
                >
                    {word}
                    {i === words.length - 1 ? '' : ''}
                </motion.span>
            ))}
        </motion.div>
    );
};

export default SplitText;
