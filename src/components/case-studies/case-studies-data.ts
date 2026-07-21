import type { TranslationKey } from "@/lib/translations";

export type CaseStudyMetric = {
  labelKey: TranslationKey;
  beforeKey: TranslationKey;
  afterKey: TranslationKey;
  improvementKey: TranslationKey;
};

export type CaseStudyItem = {
  id: string;
  image: string;
  cropKey: TranslationKey;
  locationKey: TranslationKey;
  titleKey: TranslationKey;
  summaryKey: TranslationKey;
  challengeKey: TranslationKey;
  solutionKey: TranslationKey;
  outcomeKey: TranslationKey;
  farmerNameKey: TranslationKey;
  farmerRoleKey: TranslationKey;
  metrics: CaseStudyMetric[];
};

export const caseStudies: CaseStudyItem[] = [
  {
    id: "tomato-rangpur",
    image: "https://images.unsplash.com/photo-1592841281169-0f57acffd7b1?w=900&q=80",
    cropKey: "caseStudiesPage.cropTomato",
    locationKey: "caseStudiesPage.locationRangpur",
    titleKey: "caseStudiesPage.study1Title",
    summaryKey: "caseStudiesPage.study1Summary",
    challengeKey: "caseStudiesPage.study1Challenge",
    solutionKey: "caseStudiesPage.study1Solution",
    outcomeKey: "caseStudiesPage.study1Outcome",
    farmerNameKey: "caseStudiesPage.study1Farmer",
    farmerRoleKey: "caseStudiesPage.study1Role",
    metrics: [
      {
        labelKey: "caseStudiesPage.metricYield",
        beforeKey: "caseStudiesPage.study1YieldBefore",
        afterKey: "caseStudiesPage.study1YieldAfter",
        improvementKey: "caseStudiesPage.study1YieldImprove",
      },
      {
        labelKey: "caseStudiesPage.metricLoss",
        beforeKey: "caseStudiesPage.study1LossBefore",
        afterKey: "caseStudiesPage.study1LossAfter",
        improvementKey: "caseStudiesPage.study1LossImprove",
      },
      {
        labelKey: "caseStudiesPage.metricIncome",
        beforeKey: "caseStudiesPage.study1IncomeBefore",
        afterKey: "caseStudiesPage.study1IncomeAfter",
        improvementKey: "caseStudiesPage.study1IncomeImprove",
      },
    ],
  },
  {
    id: "potato-bogra",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=900&q=80",
    cropKey: "caseStudiesPage.cropPotato",
    locationKey: "caseStudiesPage.locationBogra",
    titleKey: "caseStudiesPage.study2Title",
    summaryKey: "caseStudiesPage.study2Summary",
    challengeKey: "caseStudiesPage.study2Challenge",
    solutionKey: "caseStudiesPage.study2Solution",
    outcomeKey: "caseStudiesPage.study2Outcome",
    farmerNameKey: "caseStudiesPage.study2Farmer",
    farmerRoleKey: "caseStudiesPage.study2Role",
    metrics: [
      {
        labelKey: "caseStudiesPage.metricYield",
        beforeKey: "caseStudiesPage.study2YieldBefore",
        afterKey: "caseStudiesPage.study2YieldAfter",
        improvementKey: "caseStudiesPage.study2YieldImprove",
      },
      {
        labelKey: "caseStudiesPage.metricLoss",
        beforeKey: "caseStudiesPage.study2LossBefore",
        afterKey: "caseStudiesPage.study2LossAfter",
        improvementKey: "caseStudiesPage.study2LossImprove",
      },
      {
        labelKey: "caseStudiesPage.metricIncome",
        beforeKey: "caseStudiesPage.study2IncomeBefore",
        afterKey: "caseStudiesPage.study2IncomeAfter",
        improvementKey: "caseStudiesPage.study2IncomeImprove",
      },
    ],
  },
  {
    id: "corn-jessore",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=900&q=80",
    cropKey: "caseStudiesPage.cropCorn",
    locationKey: "caseStudiesPage.locationJessore",
    titleKey: "caseStudiesPage.study3Title",
    summaryKey: "caseStudiesPage.study3Summary",
    challengeKey: "caseStudiesPage.study3Challenge",
    solutionKey: "caseStudiesPage.study3Solution",
    outcomeKey: "caseStudiesPage.study3Outcome",
    farmerNameKey: "caseStudiesPage.study3Farmer",
    farmerRoleKey: "caseStudiesPage.study3Role",
    metrics: [
      {
        labelKey: "caseStudiesPage.metricYield",
        beforeKey: "caseStudiesPage.study3YieldBefore",
        afterKey: "caseStudiesPage.study3YieldAfter",
        improvementKey: "caseStudiesPage.study3YieldImprove",
      },
      {
        labelKey: "caseStudiesPage.metricLoss",
        beforeKey: "caseStudiesPage.study3LossBefore",
        afterKey: "caseStudiesPage.study3LossAfter",
        improvementKey: "caseStudiesPage.study3LossImprove",
      },
      {
        labelKey: "caseStudiesPage.metricIncome",
        beforeKey: "caseStudiesPage.study3IncomeBefore",
        afterKey: "caseStudiesPage.study3IncomeAfter",
        improvementKey: "caseStudiesPage.study3IncomeImprove",
      },
    ],
  },
];
