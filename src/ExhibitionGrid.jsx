import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { ExhibitionObject } from './ExhibitionObject'

const OBJECT_TYPES = ['key', 'vase', 'cube', 'lipstick', 'ball']
const ITEM_SPACING = 4
const VERTICAL_ROWS = [-6, -3, 0, 3, 6]

export function ExhibitionGrid({ focusedIndex, setFocusedIndex, slideSpeed }) {
    const rowRefs = useRef([])

    // Generate items for multiple rows with UNIQUE adjacent types
    const rows = useMemo(() => {
        return VERTICAL_ROWS.map((y, rowIndex) => {
            const count = 16
            const sequence = [];
            let lastType = null;

            for (let i = 0; i < count; i++) {
                let type;
                do {
                    type = OBJECT_TYPES[Math.floor(Math.random() * OBJECT_TYPES.length)];
                } while (type === lastType); // Ensure no adjacent duplicates

                lastType = type;
                sequence.push({
                    type,
                    id: `${rowIndex}-${i}`,
                    initialX: (i - count / 2) * ITEM_SPACING,
                });
            }

            return {
                id: rowIndex,
                y: y,
                direction: rowIndex % 2 === 0 ? -1 : 1,
                items: sequence,
                width: count * ITEM_SPACING
            }
        })
    }, [])

    useFrame((state, delta) => {
        if (focusedIndex !== null) return

        rowRefs.current.forEach((ref, index) => {
            if (!ref) return
            const row = rows[index]
            const direction = row.direction

            ref.position.x += delta * slideSpeed * direction

            // Seamless wrapping loop
            if (direction === -1) {
                if (ref.position.x < -ITEM_SPACING) ref.position.x += ITEM_SPACING
            } else {
                if (ref.position.x > ITEM_SPACING) ref.position.x -= ITEM_SPACING
            }
        })
    })

    return (
        <group>
            {rows.map((row, rowIndex) => (
                <group
                    key={row.id}
                    ref={el => rowRefs.current[rowIndex] = el}
                    position={[0, row.y, -2]}
                >
                    {row.items.map((item, index) => (
                        <ExhibitionObject
                            key={item.id}
                            type={item.type}
                            basePosition={[item.initialX, 0, 0]}
                            isFocused={focusedIndex === `${rowIndex}-${index}`}
                            onFocus={() => setFocusedIndex(`${rowIndex}-${index}`)}
                            onBlur={() => setFocusedIndex(null)}
                        />
                    ))}
                </group>
            ))}
        </group>
    )
}
