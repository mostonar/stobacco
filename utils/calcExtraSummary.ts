export interface ExtraSummaryFirst {
  selectedDate: Date;
  totalGabby: number;
  diffTime: number;
  avgGabby: {
    year: number;
    month: number;
    day: number;
  };
  totalPrice: number;
  avgPrice: {
    year: number;
    month: number;
    day: number;
  };
}
export interface ExtraSummarySecond {
  startDate: Date;
  endDate: Date;
  totalGabby: number;
  diffTime: number;
  avgGabby: {
    year: number;
    month: number;
    day: number;
  };
  totalPrice: number;
  avgPrice: {
    year: number;
    month: number;
    day: number;
  };
}
export interface ExtraSummaryThird {
  selectedDate: Date;
  year: {
    totalGabby: number;
    diffTime: number;
    avgGabby: {
      year: number;
      month: number;
      day: number;
    };
    totalPrice: number;
    avgPrice: {
      year: number;
      month: number;
      day: number;
    };
  };
  month: {
    totalGabby: number;
    diffTime: number;
    avgGabby: {
      year: number;
      month: number;
      day: number;
    };
    totalPrice: number;
    avgPrice: {
      year: number;
      month: number;
      day: number;
    };
  };
  day: {
    totalGabby: number;
    diffTime: number;
    avgGabby: {
      year: number;
      month: number;
      day: number;
    };
    totalPrice: number;
    avgPrice: {
      year: number;
      month: number;
      day: number;
    };
  };
}

const __calcExtraSummary = (totalGabby: number, diffTime: number) => {
  const totalPrice = totalGabby * 225;
  const yearVar =
    diffTime === 0 ? 1 : diffTime / (1000 * 60 * 60 * 24 * 365.25);
  const monthVar =
    diffTime === 0 ? 1 : diffTime / (1000 * 60 * 60 * 24 * 30.44);
  const dayVar = diffTime === 0 ? 1 : diffTime / (1000 * 60 * 60 * 24);
  return {
    avgGabby: {
      year: totalGabby / yearVar,
      month: totalGabby / monthVar,
      day: totalGabby / dayVar,
    },
    totalPrice,
    avgPrice: {
      year: totalPrice / yearVar,
      month: totalPrice / monthVar,
      day: totalPrice / dayVar,
    },
  };
};

export const calcExtraSummary = (calcType: string, summarys: any) => {
  if (calcType === "first") {
    return {
      ...summarys.summaryFirst,
      ...__calcExtraSummary(
        summarys.summaryFirst.totalGabby,
        summarys.summaryFirst.diffTime,
      ),
    };
  } else if (calcType === "second") {
    return {
      ...summarys.summarySecond,
      ...__calcExtraSummary(
        summarys.summarySecond.totalGabby,
        summarys.summarySecond.diffTime,
      ),
    };
  } else if (calcType === "third") {
    return {
      selectedDate: summarys.summaryThird.selectedDate,
      year: {
        ...summarys.summaryThird.year,
        ...__calcExtraSummary(
          summarys.summaryThird.year.totalGabby,
          summarys.summaryThird.year.diffTime,
        ),
      },
      month: {
        ...summarys.summaryThird.month,
        ...__calcExtraSummary(
          summarys.summaryThird.month.totalGabby,
          summarys.summaryThird.month.diffTime,
        ),
      },
      day: {
        ...summarys.summaryThird.day,
        ...__calcExtraSummary(
          summarys.summaryThird.day.totalGabby,
          summarys.summaryThird.day.diffTime,
        ),
      },
    };
    // all 인 경우
  } else {
    return {
      extraSummaryFirst: {
        ...summarys.summaryFirst,
        ...__calcExtraSummary(
          summarys.summaryFirst.totalGabby,
          summarys.summaryFirst.diffTime,
        ),
      },
      extraSummarySecond: {
        ...summarys.summarySecond,
        ...__calcExtraSummary(
          summarys.summarySecond.totalGabby,
          summarys.summarySecond.diffTime,
        ),
      },
      extraSummaryThird: {
        selectedDate: summarys.summaryThird.selectedDate,
        year: {
          ...summarys.summaryThird.year,
          ...__calcExtraSummary(
            summarys.summaryThird.year.totalGabby,
            summarys.summaryThird.year.diffTime,
          ),
        },
        month: {
          ...summarys.summaryThird.month,
          ...__calcExtraSummary(
            summarys.summaryThird.month.totalGabby,
            summarys.summaryThird.month.diffTime,
          ),
        },
        day: {
          ...summarys.summaryThird.day,
          ...__calcExtraSummary(
            summarys.summaryThird.day.totalGabby,
            summarys.summaryThird.day.diffTime,
          ),
        },
      },
    };
  }
};
