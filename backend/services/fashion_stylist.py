COLOR_RECOMMENDATIONS = {
    "warm": ["Olive", "Cream", "Camel", "Rust", "Warm brown"],
    "cool": ["Navy", "Royal blue", "Lavender", "Grey", "Emerald"],
    "neutral": ["Black", "White", "Beige", "Teal", "Burgundy"]
}


def get_style_recommendations(undertone="neutral", style="casual"):
    undertone = undertone.lower().strip()
    style = style.lower().strip()

    colors = COLOR_RECOMMENDATIONS.get(
        undertone,
        COLOR_RECOMMENDATIONS["neutral"]
    )

    style_tips = {
        "casual": "Try well-fitted jeans, clean sneakers and simple tops.",
        "formal": "Try tailored trousers, structured shirts and classic shoes.",
        "streetwear": "Try relaxed fits, layered outfits and statement sneakers.",
        "traditional": "Try elegant traditional outfits with coordinated colors.",
        "sporty": "Try comfortable activewear with breathable fabrics."
    }

    return {
        "recommended_colors": colors,
        "style_tip": style_tips.get(
            style,
            "Choose comfortable outfits with balanced colors."
        )
    }
