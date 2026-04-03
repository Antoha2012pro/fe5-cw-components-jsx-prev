import { FaClock, FaUsers, FaFire, FaSignal } from "react-icons/fa";
import RecipeInfo from "./RecipeInfo";

const RecipesList = ({ arr }) => {
    return (
        // Стилі написав з ChatGPT
        <ul
            style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "24px",
                padding: 0,
                margin: 0,
                justifyContent: "center",
            }}
        >
            {arr.map((item, index) => (
                <li
                    key={index}
                    style={{
                        listStyle: "none",
                        width: "320px",
                        backgroundColor: "#fff",
                        borderRadius: "20px",
                        overflow: "hidden",
                        boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
                    }}
                >
                    <img
                        src={item.image}
                        alt={item.name}
                        style={{
                            width: "100%",
                            height: "220px",
                            objectFit: "cover",
                            display: "block",
                        }}
                    />

                    <div style={{ padding: "18px" }}>
                        <h2
                            style={{
                                margin: "0 0 16px 0",
                                fontSize: "24px",
                                color: "#222",
                            }}
                        >
                            {item.name}
                        </h2>

                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr",
                                gap: "10px",
                            }}
                        >
                            <RecipeInfo icon={FaClock} text={`${item.time} min`} />
                            <RecipeInfo icon={FaUsers} text={`${item.servings} servings`} />
                            <RecipeInfo icon={FaFire} text={`${item.calories} cal`} />
                            <RecipeInfo icon={FaSignal} text={`Difficulty: ${item.difficulty}`} />
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    )
}

export default RecipesList
