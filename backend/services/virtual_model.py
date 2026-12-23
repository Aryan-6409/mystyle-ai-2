def create_model_description(profile):
    if not isinstance(profile, dict):
        raise ValueError("A valid body profile is required.")

    details = []

    fields = {
        "gender": "Gender",
        "age": "Age",
        "height": "Height",
        "weight": "Weight",
        "bodyShape": "Body shape",
        "skinTone": "Skin tone",
        "hairColor": "Hair color",
        "fitPreference": "Fit preference",
        "stylePreference": "Style preference"
    }

    for key, label in fields.items():
        value = profile.get(key)

        if value is not None and str(value).strip():
            details.append(f"{label}: {value}")

    if not details:
        raise ValueError("The body profile is empty.")

    return "Virtual model profile. " + ". ".join(details)
