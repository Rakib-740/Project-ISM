import React, { useState, useEffect } from 'react';
import { Card, Button, Loading } from '../components/common';
import { InvestorSearch, ProjectSelect, InvestmentForm, GenerateButton } from '../components/form';
import { DeedPreview } from '../components/deed';
import { useInvestor } from '../hooks/useInvestor';
import { usePrint } from '../hooks/usePrint';
import { projectService } from '../services';
import { EMPTY_DEED } from '../constants/deedSchema';
import { generateDeedNumber, calculateEndDate, numberToWordsBn } from '../utils';

/**
 * Main deed generation page.
 * Orchestrates investor search, project selection, investment form, and deed preview.
 */
function GenerateDeed() {
  const investorHook = useInvestor();
  const { handlePrint } = usePrint();

  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [selectedProjectId, setSelectedProjectId] = useState('');
  const [investment, setInvestment] = useState(EMPTY_DEED.investment);
  const [deedData, setDeedData] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Load projects on mount
  useEffect(() => {
    projectService.getAllProjects().then((data) => {
      setProjects(data);
      setProjectsLoading(false);
    });
  }, []);

  // Auto-fill deed number on mount
  useEffect(() => {
    setInvestment((prev) => ({
      ...prev,
      deedNumber: generateDeedNumber(1),
      deedDate: new Date().toISOString().split('T')[0],
    }));
  }, []);

  const selectedProject = projects.find((p) => p.id === selectedProjectId);

  function handleGenerate() {
    if (!investorHook.selectedInvestor || !selectedProject) return;

    setIsGenerating(true);

    const endDate = calculateEndDate(investment.startDate, selectedProject.tenureMonths);
    const amountInWords = numberToWordsBn(Number(investment.amount));

    setTimeout(() => {
      setDeedData({
        investor: investorHook.selectedInvestor,
        project: selectedProject,
        investment: { ...investment, endDate, amountInWords },
      });
      setIsGenerating(false);
    }, 400); // slight delay for UX feedback
  }

  const canGenerate =
    !!investorHook.selectedInvestor && !!selectedProjectId && !!investment.amount && !!investment.startDate;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">দলিল তৈরি করুন</h1>
        <p className="text-sm text-gray-500 mt-1">বিনিয়োগকারীর তথ্য পূরণ করুন এবং দলিল তৈরি করুন।</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Form */}
        <div className="space-y-4">
          <Card title="বিনিয়োগকারী তথ্য">
            <InvestorSearch
              query={investorHook.query}
              results={investorHook.results}
              isLoading={investorHook.isLoading}
              error={investorHook.error}
              onSearch={investorHook.search}
              onSelect={investorHook.selectInvestor}
            />
            {investorHook.selectedInvestor && (
              <div className="mt-3 p-3 bg-green-50 rounded-md text-sm text-green-800 flex items-start justify-between">
                <div>
                  <p className="font-semibold">{investorHook.selectedInvestor.name}</p>
                  <p className="text-xs text-green-600 mt-0.5">{investorHook.selectedInvestor.address}</p>
                </div>
                <button
                  onClick={investorHook.clearInvestor}
                  className="text-xs text-green-700 hover:text-red-600 ml-3 mt-0.5 underline"
                >
                  পরিবর্তন
                </button>
              </div>
            )}
          </Card>

          <Card title="প্রকল্প ও বিনিয়োগ">
            <div className="space-y-4">
              <ProjectSelect
                projects={projects}
                selectedId={selectedProjectId}
                onChange={setSelectedProjectId}
                isLoading={projectsLoading}
              />
              <InvestmentForm investment={investment} onChange={setInvestment} />
            </div>
          </Card>

          <GenerateButton onClick={handleGenerate} isLoading={isGenerating} disabled={!canGenerate} />
        </div>

        {/* Right: Preview */}
        <div>
          <Card title="দলিলের প্রিভিউ">
            {deedData ? (
              <div>
                <div className="flex justify-end mb-4">
                  <Button variant="secondary" size="sm" onClick={handlePrint}>
                    🖨️ প্রিন্ট করুন
                  </Button>
                </div>
                <DeedPreview />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center text-gray-400">
                <span className="text-4xl mb-3">📄</span>
                <p className="text-sm">দলিল তৈরি হলে এখানে প্রিভিউ দেখাবে।</p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

export default GenerateDeed;
