"""
ETL Domain Metrics & Formula Calculators (calculators.py)

Contains pure mathematical domain functions for calculating:
- Working-Age Population-Adjusted Opportunity Score
- Net Discretionary Weekly Income & Real Rent-Adjusted Purchasing Power Index
- Vacancies Per 100k Working-Age Population (Ages 15-64)
- Hourly Wage (40-hour weekly baseline)
- Annualized Income
- Year-over-Year Growth Percentage
- Value sanitization
"""

import math
from typing import Optional, Any


def sanitize_val(val: Any, fallback: Optional[float] = None) -> Optional[float]:
    """Helper to ensure floating values are valid numbers or None for missing data."""
    if val is None:
        return fallback
    try:
        f_val = float(val)
        if math.isnan(f_val) or math.isinf(f_val):
            return fallback
        return round(f_val, 2)
    except (ValueError, TypeError):
        return fallback


def calculate_hourly_wage(weekly_income: float, hours_per_week: float = 40.0) -> Optional[float]:
    """Calculates hourly wage based on a standard weekly income and full-time baseline hours."""
    if weekly_income is None or weekly_income <= 0:
        return None
    return round(weekly_income / hours_per_week, 2)


def calculate_annualized_income(weekly_income: float, weeks_per_year: float = 52.0) -> Optional[float]:
    """Calculates annualized salary from weekly earnings."""
    if weekly_income is None or weekly_income <= 0:
        return None
    return round(weekly_income * weeks_per_year, 2)


def calculate_vacancies_per_100k(vacancy_index: float, working_age_population: int) -> Optional[float]:
    """
    Calculates vacancy density per 100,000 Working-Age residents (Ages 15-64).
    Vacancies Per 100k Working-Age = (Vacancy Index / Working Age Population) * 100,000
    """
    if vacancy_index is None or working_age_population is None or working_age_population <= 0:
        return None
    return round((vacancy_index / float(working_age_population)) * 100000.0, 2)


def calculate_net_discretionary_income(weekly_income: float, mean_weekly_rent: float) -> Optional[float]:
    """Calculates Net Discretionary Weekly Income after subtracting average weekly rent."""
    if weekly_income is None or mean_weekly_rent is None or weekly_income <= 0 or mean_weekly_rent <= 0:
        return None
    return round(weekly_income - mean_weekly_rent, 2)


def calculate_purchasing_power_index(net_discretionary_income: float, base_net_income: float = 800.0) -> Optional[float]:
    """Calculates Real Rent-Adjusted Purchasing Power Index relative to $800/wk net baseline."""
    if net_discretionary_income is None or net_discretionary_income <= 0:
        return None
    return round((net_discretionary_income / base_net_income) * 100.0, 2)


def calculate_opportunity_score(
    vacancy_index: float, 
    median_weekly_income: float, 
    working_age_population: Optional[int] = None,
    base_income: float = 1200.0
) -> Optional[float]:
    """
    Legacy unnormalized Opportunity Score helper retained for backward compatibility.
    Prefer the 0-100 normalized calculators below for dashboard presentation.
    """
    if vacancy_index is None or median_weekly_income is None:
        return None
        
    if working_age_population is not None and working_age_population > 0:
        vacancies_per_100k = (vacancy_index / float(working_age_population)) * 100000.0
        score = (vacancies_per_100k / 50.0) * (median_weekly_income / base_income) * 100.0
    else:
        score = (vacancy_index / 100.0) * (median_weekly_income / base_income) * 100.0
        
    return round(score, 2)


def _clamp(value: float, low: float = 0.0, high: float = 100.0) -> float:
    return max(low, min(high, value))


def calculate_regional_opportunity_score(
    median_weekly_income: Optional[float],
    net_discretionary_income: Optional[float],
    unemployment_rate: Optional[float],
    vacancy_index: Optional[float],
) -> Optional[float]:
    """
    Calculates a normalized 0-100 Regional Opportunity Score that avoids small-region
    population-division distortion:
      - Earnings Level (0-30 pts): median weekly wage relative to $1,600/wk
      - After-Rent Cash (0-35 pts): net discretionary income relative to $1,000/wk
      - Low Unemployment Advantage (0-20 pts): lower HLFS unemployment scores higher
      - Hiring Momentum (0-15 pts): MBIE vacancy index relative to 150 baseline
    """
    if median_weekly_income is None or net_discretionary_income is None:
        return None

    wage_pts = _clamp((float(median_weekly_income) / 1600.0) * 30.0, 0.0, 30.0)
    cash_pts = _clamp((float(net_discretionary_income) / 1000.0) * 35.0, 0.0, 35.0)
    unemp_val = float(unemployment_rate) if unemployment_rate is not None else 5.7
    unemp_pts = _clamp(((10.0 - unemp_val) / 7.0) * 20.0, 0.0, 20.0)
    vac_val = float(vacancy_index) if vacancy_index is not None else 100.0
    vac_pts = _clamp((vac_val / 150.0) * 15.0, 0.0, 15.0)

    return round(_clamp(wage_pts + cash_pts + unemp_pts + vac_pts), 1)


def calculate_normalized_sector_score(
    median_weekly_income: Optional[float],
    yoy_growth_percent: Optional[float],
    vacancy_index: Optional[float],
    share_weight: float = 1.0,
    competition_index: float = 1.0,
) -> Optional[float]:
    """
    Calculates a normalized 0-100 Industry / City-Industry Opportunity Score:
      - Pay Benchmark (0-40 pts): weekly wage between $800 and $2,000
      - YoY Hiring Growth (0-35 pts): annual growth between -15% and +25%
      - Market Demand & Share (0-25 pts): share-weighted vacancy demand adjusted for competition
    """
    if median_weekly_income is None or vacancy_index is None:
        return None

    pay_pts = _clamp(((float(median_weekly_income) - 800.0) / 1200.0) * 40.0, 0.0, 40.0)
    growth_val = float(yoy_growth_percent) if yoy_growth_percent is not None else 0.0
    growth_pts = _clamp(((growth_val + 15.0) / 40.0) * 35.0, 0.0, 35.0)
    comp_factor = min(1.5, max(0.5, 1.0 / max(0.5, float(competition_index))))
    demand_raw = (float(vacancy_index) * float(share_weight) * comp_factor) / 220.0
    demand_pts = _clamp(demand_raw * 25.0, 0.0, 25.0)

    return round(_clamp(pay_pts + growth_pts + demand_pts), 1)


def calculate_normalized_occupation_score(
    mid_weekly_income: Optional[float],
    annual_change_percent: Optional[float],
) -> Optional[float]:
    """
    Calculates a normalized 0-100 ANZSCO Occupation Opportunity Score:
      - Pay Tier (0-45 pts): weekly wage between $800 and $2,600
      - YoY Demand Growth (0-55 pts): annual growth between -20% and +40%
    """
    if mid_weekly_income is None or annual_change_percent is None:
        return None

    pay_pts = _clamp(((float(mid_weekly_income) - 800.0) / 1800.0) * 45.0, 0.0, 45.0)
    growth_pts = _clamp(((float(annual_change_percent) + 20.0) / 60.0) * 55.0, 0.0, 55.0)
    return round(_clamp(pay_pts + growth_pts), 1)


def calculate_yoy_growth(current_val: float, previous_val: float) -> Optional[float]:
    """Calculates Year-over-Year percentage growth."""
    if current_val is None or previous_val is None or previous_val <= 0:
        return None
    growth = ((current_val - previous_val) / previous_val) * 100.0
    return round(growth, 2)
