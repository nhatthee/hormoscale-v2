"use client";

import CalculatorInputColumn from "@/components/calculator/CalculatorInputColumn";
import CalculatorWorkspace from "@/components/calculator/CalculatorWorkspace";
import {
  defaultForm,
  toGlp1ProjectionInput,
  type CalculatorFormState,
} from "@/components/calculator/types";
import {
  calculateGlp1Projection,
  type Glp1ProjectionResult,
} from "@/lib/glp1-projection";
import { type FormEvent, useCallback, useState } from "react";

export default function GLP1WeightProjectionCalculator() {
  const [form, setForm] = useState<CalculatorFormState>(defaultForm);
  const [result, setResult] = useState<Glp1ProjectionResult | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const updateForm = useCallback(
    <K extends keyof CalculatorFormState>(key: K, value: CalculatorFormState[K]) => {
      setForm((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const projection = calculateGlp1Projection(toGlp1ProjectionInput(form));
    if (!projection) {
      setFormError(
        "Check your inputs: weights and measurements must be positive, and goal weight should be below your current weight.",
      );
      setResult(null);
      return;
    }
    setFormError(null);
    setResult(projection);
  };

  return (
    <div className="flex flex-col gap-4 sm:gap-5 xl:flex-row xl:items-start xl:gap-8">
      <CalculatorInputColumn
        form={form}
        formError={formError}
        onChange={updateForm}
        onSubmit={handleSubmit}
      />
      <CalculatorWorkspace result={result} form={form} />
    </div>
  );
}
