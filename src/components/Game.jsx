import { useState, useEffect } from "react";

export default function Game() {
    const gameMap = [
        ["wall", "wall", "wall", "wall", "wall"],
        ["wall", "floor", "floor", "floor", "wall"],
        ["wall", "floor", "floor", "floor", "wall"],
        ["wall", "floor", "floor", "floor", "wall"],
        ["wall", "wall", "wall", "wall", "wall"]
    ];

    const [playerPosition, setPlayerPosition] = useState({
        x: 2,
        y: 2
    });

    const mapRender = gameMap.map((row, y) => (
        <div key={y} style={{ display: "flex" }}>
            {row.map((tile, x) => (
                <div
                    key={x}
                    style={{
                        width: 30,
                        height: 30,
                        background: tile === "wall" ? "#8B9299" : "#454B50",
                        border: "1px #000 solid",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center"
                    }}
                >
                    {playerPosition.x === x && playerPosition.y === y && "@"}
                </div>
            ))}
        </div>
    ));

    useEffect(() => {
        const handleKeyDown = (e) => {
            console.log(e.key);
            setPlayerPosition((prev) => {
                switch (e.key) {
                    case "w":
                        return { ...prev, y: prev.y - 1 };
                    case "s":
                        return { ...prev, y: prev.y + 1 };
                    case "a":
                        return { ...prev, x: prev.x - 1 };
                    case "d":
                        return { ...prev, x: prev.x + 1 };
                    default:
                        return prev;
                }
            });

            if (
                nextPosition.y >= gameMap.length ||
                nextPosition.y < 0 ||
                nextPosition.x >= gameMap[0].length ||
                nextPosition.x < 0 ||
                gameMap[nextPosition.y][nextPosition.x] === "wall"
            ) setPlayerPosition(playerPosition);
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    return (
        <>
            <div>Bruhogue</div>
            <div>
                {mapRender}
            </div>
        </>
    );
}

// export default function Game() {
//     const [enemyPosition, setEnemyPosition] = useState({
//         x: 2,
//         y: 1
//     })
//     // game state
//     const isFirstRender = useRef(true);

//     // player movement
//     useEffect(() => {
//         function handleKeyDown(e) {
//             setPlayerPosition((prev) => {
//                 let nextPosition = {
//                     x: null,
//                     y: null
//                 };

//                 switch (e.key) {
//                     case "w":
//                         nextPosition = { ...prev, y: prev.y - 1, };
//                         break;
//                     case "s":
//                         nextPosition = { ...prev, y: prev.y + 1, };
//                         break;
//                     case "a":
//                         nextPosition = { ...prev, x: prev.x - 1, };
//                         break;
//                     case "d":
//                         nextPosition = { ...prev, x: prev.x + 1, };
//                         break;
//                     default:
//                         return prev;
//                 };

//                 if (
//                     nextPosition.y >= gameMap.length ||
//                     nextPosition.y < 0 ||
//                     nextPosition.x >= gameMap[0].length ||
//                     nextPosition.x < 0 ||
//                     gameMap[nextPosition.y][nextPosition.x] === "wall"
//                 ) {
//                     return prev;
//                 } return nextPosition;

//             });
//         };
//         window.addEventListener("keydown", handleKeyDown);

//         return () => window.removeEventListener("keydown", handleKeyDown);
//     }, []);

//     useEffect(() => {
//         console.log(`the player is in: ${playerPosition.x}, ${playerPosition.y}`);
//         console.log(`the goblin is in: ${enemyPosition.x}, ${enemyPosition.y}`);
//     }, [playerPosition]);

//     useEffect(() => {
//         setEnemyPosition({
//             x: 3,
//             y: 1
//         });
//     }, [playerPosition])

//     return (
//         <>
//             <div>
//                 <h1>Bruhogue</h1>
//             </div>
//             <div>
//                 <p>Player Position: {playerPosition.x}, {playerPosition.y}</p>
//             </div>
//             <div>
//                 {gameMap.map((row, y) => (
//                     <div key={y} style={{ display: "flex" }}>
//                         {row.map((tile, x) => (
//                             <div
//                                 key={x}
//                                 style={{
//                                     width: 30,
//                                     height: 30,
//                                     backgroundColor: tile === "wall" ? "black" : "lightgray",
//                                     border: "1px solid #333",
//                                     color: "#F00"
//                                 }}
//                             >
//                                 {playerPosition.x === x && playerPosition.y === y && "@"}
//                                 {enemyPosition.x === x && enemyPosition.y === y && "G"}
//                             </div>
//                         ))}
//                     </div>
//                 ))}
//             </div>
//         </>
//     );
// }