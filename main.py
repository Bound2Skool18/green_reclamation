import pandas as pd
import numpy as np

num_plots = 20

data = {
    "plot_id": np.arange(1, num_plots + 1),
    "soil_quality": np.round(np.random.uniform(0.3, 0.9, num_plots), 2),
    "rainfall": np.round(np.random.uniform(20, 200, num_plots), 1),
    "temperature": np.round(np.random.uniform(10, 35, num_plots), 1),
    "vegatation_index": np.round(np.random.uniform(0.2, 0.9, num_plots), 2),
    "water_availability": np.round(np.random.uniform(0.1, 1.0, num_plots), 2),
}

df = pd.DataFrame(data)


def calculate_replant_score(row):
    return round(
        (1 - row["soil_quality"])
        * (1 - row["vegatation_index"])
        * row["water_availability"],
        2,
    )


def calculate_irrigation_need(row):
    if row["rainfall"] < 50 or row["water_availability"] < 0.3:
        return "High"
    elif row["rainfall"] < 100:
        return "Medium"
    else:
        return "Low"


def calculate_soil_recovery_time(row):
    return int((1 - row["soil_quality"]) * 90)


df["replant_area_score"] = df.apply(calculate_replant_score, axis=1)
df["irrigation_need"] = df.apply(calculate_irrigation_need, axis=1)
df["soil_recovery_time"] = df.apply(calculate_soil_recovery_time, axis=1)

df.to_csv("data/simulation.csv", index=False)

print(df.head())
