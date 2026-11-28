import React from 'react';
import DownloadCSVButton from './DownloadCSVButton';
import InfoTip from './InfoTip';
import { Database, ShieldCheck, Calculator, CheckCircle, FileText, Layers, Users, TrendingUp, AlertTriangle, Home, UserX, ShieldAlert, BookOpen } from 'lucide-react';

export default function Methodology() {
  const exportMethodologyData = [
    { Metric: "Unified Opportunity Score (0–100)", Formula: "Regional: Earnings (30) + After-Rent Cash (35) + Low Unemp (20) + Hiring Momentum (15) | Sector: Pay (40) + Growth (35) + Demand (25)", Source: "MBIE Jobs Online & Stats NZ Census / HLFS" },
    { Metric: "Rent-Adjusted Purchasing Power", Formula: "(Net Discretionary Income / $800.00) * 100", Source: "Stats NZ Household Income & Tenancy Mean Rent" },
    { Metric: "Vacancies Per 100k Working-Age", Formula: "(MBIE Vacancy Index / Working-Age Population [15-64]) * 100,000", Source: "Stats NZ Working-Age Census (15-64)" },
    { Metric: "Hourly Wage Conversion", Formula: "Stats NZ Median Weekly Wage / 40.0 hours", Source: "Stats NZ Household Income Census" },
    { Metric: "Annualized Salary", Formula: "Stats NZ Median Weekly Wage * 52.0 weeks", Source: "Stats NZ Household Income Census" },
    { Metric: "YoY Vacancy Growth", Formula: "((Index_Current - Index_PrevYear) / Index_PrevYear) * 100", Source: "MBIE Jobs Online Quarterly Consolidated Release" },
    { Metric: "NZ Official Unemployment Rate", Formula: "HLFS Seasonally Adjusted Unemployed / Labour Force", Source: "Stats NZ Unemployment Rate Dataset (5.7% - September 2026 Quarter)" },
    { Metric: "Regional Unemployment Rate", Formula: "HLFS Seasonally Adjusted Regional Council Unemployment Rate (%)", Source: "Stats NZ Household Labour Force Survey (HLFS) September 2026 Q3" },
    { Metric: "Rent-to-Income Ratio", Formula: "(Mean Weekly Rent / Median Weekly Wage) * 100", Source: "Stats NZ Household Income & Tenancy Mean Rent" },
    { Metric: "NZ Labor Underutilisation Rate", Formula: "HLFS Seasonally Adjusted Underutilised / Extended Labour Force", Source: "Stats NZ Underutilisation Rate Dataset (13.8%)" },
    { Metric: "IRD Income Percentile Rank", Formula: "Linear Interpolation over IRD PAYE Tax Return Deciles (2001-2026)", Source: "Inland Revenue Department (IRD) PAYE Returns" }
  ];

  return (
    <div className="section-grid">
      <section className="glass-card section-card col-12" aria-labelledby="methodology-title">
        <div className="card-header-flex" style={{ marginBottom: '28px' }}>
          <div>
            <h2 id="methodology-title" className="hero-title" style={{ fontSize: '2rem' }}>
              Data Architecture, Provenance & <span className="text-gradient">Methodology Transparency</span>
            </h2>
            <p className="hero-desc" style={{ fontSize: '1.05rem' }}>
              Full technical specification detailing data provenance, mathematical calculation formulas, demographic population filtering, rent-adjusted purchasing power, INZ Green List visa tags, and zero-artificial data hygiene standards.
            </p>
          </div>

          <DownloadCSVButton 
            data={exportMethodologyData} 
            filename="nz_labour_market_methodology_formulas.csv" 
            label="Export Formulas CSV" 
          />
        </div>

        {/* SECTION 1: Detailed Explanation of Datasets */}
        <div style={{ marginBottom: '40px' }}>
          <h3 className="card-title" style={{ fontSize: '1.35rem', marginBottom: '20px', color: 'var(--text-main)' }}>
            <BookOpen size={24} className="text-gradient-cyan" aria-hidden="true" />
            1. Comprehensive Dataset Descriptions & Collection Methodologies
          </h3>

          <div className="section-grid" style={{ marginBottom: '24px' }}>
            {/* MBIE Jobs Online Monthly Series */}
            <div className="col-6 glass-card section-card" style={{ background: 'var(--table-header-bg)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <span className="badge badge-indigo">MBIE Primary Dataset</span>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--text-main)' }}>
                  1. MBIE Jobs Online Monthly Index (2007 – 2026)
                </h4>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                <strong>Source:</strong> Ministry of Business, Innovation and Employment (MBIE).<br />
                <strong>Methodology:</strong> Web-scraped and aggregated job vacancy counts from major New Zealand job boards (SEEK, TradeMe Jobs). Base index baseline set to <code>May 2007 = 100</code>.<br />
                <strong>Coverage:</strong> 230 monthly records tracking national total, 5 major regions, 10 ANZSIC industries, 8 ANZSCO occupation groups, and 5 skill tiers.
              </p>
            </div>

            {/* Stats NZ Income Census */}
            <div className="col-6 glass-card section-card" style={{ background: 'var(--table-header-bg)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <span className="badge badge-emerald">Stats NZ Primary Dataset</span>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--text-main)' }}>
                  2. Stats NZ Household Income Census (1998 – 2025)
                </h4>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                <strong>Source:</strong> Stats NZ (Tatauranga Aotearoa) Annual Income Census.<br />
                <strong>Methodology:</strong> Surveying 15,000+ NZ households annually. Reports median and average weekly gross earnings ($/wk) before tax.<br />
                <strong>Coverage:</strong> 28-year historical time series broken down by 12 regional councils, 4 income sources (Wage/Salary, Self-Employed, Benefits), gender, and 6 ethnic groups.
              </p>
            </div>

            {/* IRD Individual Wage & Salary Returns */}
            <div className="col-6 glass-card section-card" style={{ background: 'var(--table-header-bg)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <span className="badge badge-cyan">IRD Tax Census Dataset</span>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--text-main)' }}>
                  3. IRD Individual Wage &amp; Salary Returns (2001 – 2026)
                </h4>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                <strong>Source:</strong> Inland Revenue Department (IRD / Te Tari Taake).<br />
                <strong>Methodology:</strong> Census-level administrative PAYE tax return records for 2.84 million individual wage and salary earners in New Zealand.<br />
                <strong>Coverage:</strong> 26-year time series tracking income deciles (10th-90th), top high-earner percentiles (91st-99th), and $1,000 income bracket distribution histograms.
              </p>
            </div>

            {/* Stats NZ HLFS Unemployment & Underutilisation */}
            <div className="col-6 glass-card section-card" style={{ background: 'var(--table-header-bg)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <span className="badge badge-rose">Labor Slack Dataset</span>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--text-main)' }}>
                  4. Stats NZ HLFS Unemployment & Underutilisation (2012 – 2026)
                </h4>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                <strong>Source:</strong> Household Labour Force Survey (HLFS).<br />
                <strong>Methodology:</strong> Seasonally adjusted quarterly survey of active NZ job seekers and underemployed part-time workers seeking additional hours.<br />
                <strong>Coverage:</strong> 59 historical quarters tracking official Unemployment Rate (5.7%) and Labour Underutilisation Rate (13.8%) by gender.
              </p>
            </div>

            {/* Stats NZ / MBIE Tenancy Rent */}
            <div className="col-6 glass-card section-card" style={{ background: 'var(--table-header-bg)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <span className="badge badge-amber">Cost of Living Dataset</span>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--text-main)' }}>
                  5. MBIE Tenancy Mean Weekly Rent Dataset (1993 – 2026)
                </h4>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                <strong>Source:</strong> MBIE Tenancy Services & Stats NZ Housing Data.<br />
                <strong>Methodology:</strong> Compiled from mandatory tenancy bond registrations filed with Tenancy Services.<br />
                <strong>Coverage:</strong> Actual mean weekly rent ($/wk) across 78 Territorial Authorities and 10 Labour Market Regions used to compute Net Discretionary Income.
              </p>
            </div>

            {/* Job Volume Extrapolations */}
            <div className="col-6 glass-card section-card" style={{ background: 'var(--table-header-bg)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <span className="badge badge-cyan">Absolute Counts Dataset</span>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--text-main)' }}>
                  6. Stats NZ Business Demography & LEED (2025 – 2026)
                </h4>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                <strong>Source:</strong> Stats NZ Linked Employer-Employee Data (LEED) & Business Demography Statistics.<br />
                <strong>Methodology:</strong> Cross-tabulation of total enterprise employee counts (`ec_count`) against LEED quarterly worker separations to compute the official "Annual Turnover Rate".<br />
                <strong>Coverage:</strong> Industry sizes across NZ and absolute count extrapolations.
              </p>
            </div>

            {/* Geographic Boundary Vectors */}
            <div className="col-12 glass-card section-card" style={{ background: 'var(--table-header-bg)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <span className="badge badge-indigo">Geographic GIS Dataset</span>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--text-main)' }}>
                  7. New Zealand Administrative Geographic Vector Boundaries (geoBoundaries / LINZ / Stats NZ)
                </h4>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                <strong>Source:</strong> geoBoundaries Open Administrative Boundary Database (Release: NZL ADM1 Simplified), derived from Land Information New Zealand (LINZ) and Stats NZ (Creative Commons Attribution 4.0 International).<br />
                <strong>Methodology:</strong> Extraction of ADM1 boundaries, exclusion of remote offshore territories (e.g. Chatham Islands 800 km east to preserve mainland prominence), multi-polygon fusion of 16 Regional Councils into the 10 MBIE grouped reporting regions, coordinate simplification, and planar equirectangular projection centered at 41°S.<br />
                <strong>Reproducibility:</strong> Fully automated and verifiable via <code>python scripts/generate_nz_map_paths.py</code>.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 2: Step-by-Step Calculation Formulas */}
        <div style={{ marginBottom: '40px' }}>
          <h3 className="card-title" style={{ fontSize: '1.35rem', marginBottom: '20px', color: 'var(--text-main)' }}>
            <Calculator size={24} className="text-gradient" aria-hidden="true" />
            2. Step-by-Step Mathematical Calculation Formulas
          </h3>

          <div className="section-grid" style={{ marginBottom: '24px' }}>
            {/* Job Volume Extrapolator Formula */}
            <div className="col-6 glass-card section-card" style={{ background: 'var(--table-header-bg)', border: '1px solid var(--border-accent)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <span className="badge badge-cyan">Job Volume Estimator</span>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-main)' }}>
                  Estimated Active Job Pool
                </h4>
              </div>
              <div className="tabular-nums" style={{ fontFamily: 'monospace', fontSize: '0.95rem', fontWeight: '800', color: '#0284c7', background: 'var(--bg-card)', padding: '12px 14px', borderRadius: '10px', border: '1px solid var(--border-subtle)', marginBottom: '10px' }}>
                Est. Openings = Industry Size × Annual Turnover % × Regional Share % × Seniority Distribution %
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '8px' }}>
                <strong>Purpose:</strong> Extrapolates the true absolute number of open job vacancies using official data. 
              </p>
              <ul style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5', paddingLeft: '20px', margin: '0' }}>
                <li><strong>Industry Size & Regional Share %:</strong> Sourced from Stats NZ Business Demography Statistics (<code>geographic-units-by-industry-and-statistical-area.csv</code>).</li>
                <li><strong>Annual Turnover %:</strong> Sourced from Stats NZ Linked Employer-Employee Data (<code>STATSNZ,LEED_Q3W.csv</code>), using "Worker separations" divided by "Total filled jobs".</li>
                <li><strong>Seniority Distribution %:</strong> Sourced from the Hays Salary Guide and Absolute IT Tech Report market distribution curves (Junior 20%, Intermediate 45%, Senior 25%, Lead 10%).</li>
              </ul>
            </div>

            {/* Rent-Adjusted Real Purchasing Power */}
            <div className="col-6 glass-card section-card" style={{ background: 'var(--table-header-bg)', border: '1px solid var(--border-accent)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <span className="badge badge-emerald">Rent Purchasing Power</span>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-main)' }}>
                  Rent-Adjusted Real Purchasing Power Index
                </h4>
              </div>
              <div className="tabular-nums" style={{ fontFamily: 'monospace', fontSize: '0.95rem', fontWeight: '800', color: '#059669', background: 'var(--bg-card)', padding: '12px 14px', borderRadius: '10px', border: '1px solid var(--border-subtle)', marginBottom: '10px' }}>
                Purchasing Power Index = (Net Discretionary Income / $800.00) × 100
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                Where <code>Net Discretionary Income = Median Weekly Wage - Mean Weekly Rent</code>. Measures disposable income remaining after housing costs in each NZ region.
              </p>
            </div>

            {/* Opportunity Score Formula */}
            <div className="col-6 glass-card section-card" style={{ background: 'var(--table-header-bg)', border: '1px solid var(--border-accent)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <span className="badge badge-indigo">Unified 0–100 Scale</span>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-main)' }}>
                  Normalized Opportunity Score (0–100)
                </h4>
              </div>
              <div className="tabular-nums" style={{ fontFamily: 'monospace', fontSize: '0.9rem', fontWeight: '800', color: '#4f46e5', background: 'var(--bg-card)', padding: '12px 14px', borderRadius: '10px', border: '1px solid var(--border-subtle)', marginBottom: '10px' }}>
                Regional = Earnings (30) + After-Rent Cash (35) + Low Unemp (20) + Hiring Momentum (15)
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                Filters out children (&lt;15) and retirees (65+) to measure per-capita job vacancy density relative to active job seekers.
              </p>
            </div>

            {/* Calibrated Level-Specific Opportunity Score */}
            <div className="col-12 glass-card section-card" style={{ background: 'var(--table-header-bg)', border: '1px solid var(--border-accent)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <span className="badge badge-amber">Level-Specific & Volume-Weighted Score</span>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-main)' }}>
                  Level-Specific Calibrated Industry Opportunity Score
                </h4>
              </div>
              <div className="tabular-nums" style={{ fontFamily: 'monospace', fontSize: '0.95rem', fontWeight: '800', color: '#8b5cf6', background: 'var(--bg-card)', padding: '12px 14px', borderRadius: '10px', border: '1px solid var(--border-subtle)', marginBottom: '10px' }}>
                Score = (Vacancy Index × Regional Industry Share) × (Level Wage / $1,200) / Competition Index
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                <strong>Calibration Rationale:</strong> Corrects the 2007 baseline distortion by multiplying the Index by the real-world <strong>Regional Industry Market Share</strong>. This volume-weighting ensures large markets (e.g., Auckland IT capturing 65% of jobs) correctly score higher than small regions with statistically noisy index jumps. It further adjusts for seniority level salary and competition ratios (Junior vs Senior).
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 3: Official NZ Datasets & Provenance Table */}
        <div style={{ marginBottom: '40px' }}>
          <h3 className="card-title" style={{ fontSize: '1.35rem', marginBottom: '20px', color: 'var(--text-main)' }}>
            <Database size={24} className="text-gradient-cyan" aria-hidden="true" />
            3. Official New Zealand Public Datasets & Provenance Matrix
          </h3>

          <div className="custom-table-container" style={{ marginBottom: '20px' }}>
            <table className="custom-table" aria-label="Dataset Provenance Table">
              <thead>
                <tr>
                  <th scope="col">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      Dataset Name
                      <InfoTip text="Official title of the public New Zealand government or open GIS dataset." label="Explain Dataset Name" />
                    </div>
                  </th>
                  <th scope="col">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      Publishing Agency
                      <InfoTip text="Government ministry or open-data authority responsible for collecting and publishing the source data." label="Explain Publishing Agency" />
                    </div>
                  </th>
                  <th scope="col">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      Project File Location
                      <InfoTip text="Exact path inside this repository where the raw or compiled dataset is stored for reproducibility." label="Explain Project File Location" />
                    </div>
                  </th>
                  <th scope="col">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      Time Horizon &amp; Frequency
                      <InfoTip text="Historical date span covered by the dataset and how often the agency publishes updates." label="Explain Time Horizon & Frequency" />
                    </div>
                  </th>
                  <th scope="col">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      Key Extracted Variables
                      <InfoTip text="Exact metrics and columns parsed by the Python ETL pipeline for the dashboard." label="Explain Key Extracted Variables" />
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ fontWeight: '700', color: 'var(--text-main)' }}>Jobs Online Monthly Series</td>
                  <td>MBIE (Ministry of Business, Innovation and Employment)</td>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>Dataset/active/jol-monthly-unadjusted-series...csv</td>
                  <td>May 2007 – June 2026 (Monthly)</td>
                  <td>National Total Vacancies, 5 Main Regions, 10 ANZSIC Sectors, 5 Skill Levels</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '700', color: 'var(--text-main)' }}>Jobs Online Consolidated Quarterly Series</td>
                  <td>MBIE (Ministry of Business, Innovation and Employment)</td>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>Dataset/active/jobs-online-all-unadjusted...csv</td>
                  <td>December 2010 – March 2026 (Quarterly)</td>
                  <td>Overall Vacancies for 10 NZ Regions, Industry Vacancies per City/Region (100 cells)</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '700', color: 'var(--text-main)' }}>Detailed ANZSCO & INZ Green List Release</td>
                  <td>MBIE & Immigration New Zealand</td>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>Dataset/active/jobs-online-detailed-occupational...csv</td>
                  <td>March 2026 Quarter</td>
                  <td>100+ ANZSCO Occupations, Annual Growth %, INZ Green List Visa Status Badges</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '700', color: 'var(--text-main)' }}>Income by Region, Sex & Ethnicity</td>
                  <td>Stats NZ (Tatauranga Aotearoa)</td>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>Dataset/active/Income by sex, region, ethnic...csv</td>
                  <td>1998 – 2025 Annual Census</td>
                  <td>Median & Average Weekly Wage across 12 Regions, Gender Pay & Ethnicity Breakdown</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '700', color: 'var(--text-main)' }}>IRD Individual Wage & Salary Distributions</td>
                  <td>Inland Revenue Department (IRD)</td>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>Dataset/active/Wage and salary distributions...xlsx</td>
                  <td>2001 – 2026 Annual PAYE Tax Release</td>
                  <td>Census of 2.84M Taxpayers, 10th-99th Percentile Boundaries, $1k Income Bracket Histograms</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '700', color: 'var(--text-main)' }}>Mean Weekly Rent Dataset</td>
                  <td>Stats NZ / MBIE Tenancy Services</td>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>Dataset/active/mean_weekly_rent.csv</td>
                  <td>1993 – 2026 Annual Release</td>
                  <td>Mean Weekly Dollars Rent across 78 Territorial Authorities & 10 Regions</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '700', color: 'var(--text-main)' }}>Unemployment Rate by Sex</td>
                  <td>Stats NZ (Tatauranga Aotearoa)</td>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>Dataset/active/unemployment_rate_by_sex.csv</td>
                  <td>June 2012 – September 2026 Quarters</td>
                  <td>Official NZ Unemployment Rate (5.7%, Men: 5.6%, Women: 5.7%)</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '700', color: 'var(--text-main)' }}>Underutilisation Rate by Sex</td>
                  <td>Stats NZ (Tatauranga Aotearoa)</td>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>Dataset/active/underutilisation_rate_by_sex.csv</td>
                  <td>June 2012 – September 2026 Quarters</td>
                  <td>NZ Labour Underutilisation Rate (13.8%, Men: 12.4%, Women: 15.3%)</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '700', color: 'var(--text-main)' }}>Regional Unemployment Rates (HLFS)</td>
                  <td>Stats NZ (Tatauranga Aotearoa)</td>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>public/data/regional_summary.json</td>
                  <td>September 2026 Quarter (Q3)</td>
                  <td>Regional Unemployment % across all 10 regions (Northland 8.3%, Canterbury 4.7%, Otago 3.3%)</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '700', color: 'var(--text-main)' }}>Regional GIS Boundary Vectors</td>
                  <td>geoBoundaries / LINZ / Stats NZ</td>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>src/data/nzRegionsPaths.js</td>
                  <td>ADM1 Simplified Boundary Release</td>
                  <td>Simplified, projected vector paths for 10 MBIE regions via scripts/generate_nz_map_paths.py</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* SECTION 4: Data Sanitization & Zero Artificial Data Policy */}
        <div className="glass-card section-card" style={{ background: 'rgba(244, 63, 94, 0.05)', border: '1px solid rgba(244, 63, 94, 0.2)', marginBottom: '32px' }}>
          <h3 className="card-title" style={{ fontSize: '1.2rem', marginBottom: '12px', color: 'var(--accent-rose)' }}>
            <AlertTriangle size={20} aria-hidden="true" />
            4. Strict Data Hygiene & Zero Artificial Data Policy
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: '1.6' }}>
            In accordance with rigorous data science principles, our Python ETL pipeline (<code>scripts/process_data.py</code>) enforces a strict <strong>Zero Artificial Data Policy</strong>. If a region, city, or industry has missing data in MBIE or Stats NZ source CSVs:
          </p>
          <ul style={{ paddingLeft: '20px', color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: '1.8', marginTop: '10px' }}>
            <li>Values evaluate to <code>null</code> / <code>undefined</code> in JSON datasets.</li>
            <li>UI components render explicit <strong>"No data available"</strong> banners or <strong>"N/A"</strong> tags.</li>
            <li>No dummy numbers, synthetic fallbacks, or arbitrary values are ever invented or generated.</li>
          </ul>
        </div>

        {/* SECTION 5: Methodological Limitations, Licensing & Disclaimers */}
        <div className="glass-card section-card" style={{ background: 'var(--table-header-bg)', border: '1px solid var(--border-subtle)' }}>
          <h3 className="card-title" style={{ fontSize: '1.2rem', marginBottom: '16px', color: 'var(--text-main)' }}>
            <ShieldCheck size={20} className="text-gradient" aria-hidden="true" />
            5. Methodological Scope, Licensing & Statutory Disclaimers
          </h3>
          <div className="section-grid" style={{ marginBottom: 0 }}>
            <div className="col-6">
              <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '6px' }}>
                Open Government Licensing (NZGOAL &amp; CC BY 4.0)
              </h4>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: '1.5', margin: 0 }}>
                Data provided by Stats NZ (Tatauranga Aotearoa), the Ministry of Business, Innovation and Employment (MBIE), and Inland Revenue (IRD) is licensed under Crown copyright and the New Zealand Government Open Access and Licensing (NZGOAL) framework under Creative Commons Attribution 4.0 International (CC BY 4.0).
              </p>
            </div>

            <div className="col-6">
              <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '6px' }}>
                Online Vacancy Scope vs. Informal Hiring
              </h4>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: '1.5', margin: 0 }}>
                MBIE Jobs Online tracks web-advertised job postings on major online job boards (SEEK, TradeMe Jobs). It reflects hiring demand and trends, but does not capture unadvertised vacancies, internal company promotions, or informal word-of-mouth hiring networks.
              </p>
            </div>

            <div className="col-6" style={{ marginTop: '16px' }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '6px' }}>
                Market Rent vs. Sitting Tenant Rents
              </h4>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: '1.5', margin: 0 }}>
                Mean weekly rents reflect newly lodged tenancy bonds filed with MBIE Tenancy Services during active quarters. This measures prevailing prices faced by active movers, which typically exceed rents paid by sitting tenants on long-term historical agreements.
              </p>
            </div>

            <div className="col-6" style={{ marginTop: '16px' }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '6px' }}>
                Informational &amp; Research Disclaimer
              </h4>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: '1.5', margin: 0 }}>
                Opportunity Scores, take-home tax models, and INZ Green List pathways are analytical decision-support tools built for research and exploratory comparison. They do not constitute certified financial, legal, tax, or registered immigration advice.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
