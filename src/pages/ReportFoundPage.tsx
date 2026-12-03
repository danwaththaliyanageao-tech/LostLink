import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Category } from '../types';
import { ShieldAlert, Award, CheckCircle2, ArrowRight, Upload, Search, FileText } from 'lucide-react';
import { ImageUploadPreview } from '../components/ImageUploadPreview';

const CATEGORIES: Category[] = [
  'Phone',
  'Wallet',
  'ID / Document',
  'Bag',
  'Keys',
  'Electronics',
  'Clothing',
  'Jewelry',
  'Other',
];

const SRI_LANKA_DISTRICTS = [
  'Colombo',
  'Gampaha',
  'Kalutara',
  'Kandy',
  'Galle',
  'Matara',
  'Kurunegala',
  'Jaffna',
  'Anuradhapura',
  'Badulla',
  'Ratnapura',
];

export const ReportFoundPage: React.FC = () => {
  const { addFoundReport, navigate, t } = useApp();

  const [category, setCategory] = useState<Category>('Bag');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [generalLocation, setGeneralLocation] = useState('');
  const [district, setDistrict] = useState('Colombo');
  const [date, setDate] = useState('2026-09-27');
  const [approxTime, setApproxTime] = useState('02:15 PM');
  const [additionalDetails, setAdditionalDetails] = useState('');
  const [contactMethod, setContactMethod] = useState<'In-App Secure Connect' | 'Phone (Masked)' | 'Email (Masked)'>('In-App Secure Connect');
  const [imageUrl, setImageUrl] = useState<string>('/src/assets/images/item_blue_backpack_1790927516658.jpg');

  // Form and validation state
  const [submittedReportId, setSubmittedReportId] = useState<string | null>(null);
  const [submittedReport, setSubmittedReport] = useState<{ id: string; title: string; imageUrl?: string } | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const getCategoryLabel = (cat: Category) => {
    const keyMap: Record<Category, string> = {
      'Phone': 'cat_phone',
      'Wallet': 'cat_wallet',
      'ID / Document': 'cat_id_document',
      'Bag': 'cat_bag',
      'Keys': 'cat_keys',
      'Electronics': 'cat_electronics',
      'Clothing': 'cat_clothing',
      'Jewelry': 'cat_jewelry',
      'Other': 'cat_other',
    };
    return t(keyMap[cat], cat);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!category) {
      setFormError(t('please_select_category', 'Please select a category.'));
      return;
    }
    if (!title.trim()) {
      setFormError(t('please_enter_title', 'Please enter an item title.'));
      return;
    }
    if (!description.trim()) {
      setFormError(t('please_add_description', 'Please describe the item.'));
      return;
    }
    if (!generalLocation.trim()) {
      setFormError(t('please_enter_location', 'Please add the general location.'));
      return;
    }

    const res = addFoundReport({
      category,
      title: title.trim(),
      description: description.trim(),
      generalLocation: generalLocation.trim(),
      district,
      date,
      approxTime,
      additionalDetails: additionalDetails.trim(),
      contactMethod,
      imageUrl: imageUrl || '/src/assets/images/item_blue_backpack_1790927516658.jpg',
    });

    if (res.success && res.report) {
      setSubmittedReportId(res.report.id);
      setSubmittedReport({
        id: res.report.id,
        title: res.report.title,
        imageUrl: res.report.imageUrl,
      });
    } else {
      setFormError(res.error || 'Something went wrong. Please try again.');
    }
  };

  if (submittedReportId) {
    return (
      <div className="max-w-2xl mx-auto py-12 px-4">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 sm:p-10 text-center space-y-6">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border-2 border-emerald-200">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
              {t('report_ref', 'Report Ref:')} #{submittedReportId}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {t('found_report_active', 'Thank you for reporting it.')}
            </h1>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              {t('found_report_active_desc', 'Someone may be looking for this item. Your report is now visible to people searching for lost belongings in your area.')}
            </p>
          </div>

          {submittedReport?.imageUrl && (
            <div className="flex items-center justify-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl max-w-sm mx-auto">
              <img
                src={submittedReport.imageUrl}
                alt="Reported found item"
                className="w-14 h-14 rounded-lg object-cover border border-slate-300 shadow-2xs"
              />
              <div className="text-left text-xs">
                <span className="font-bold text-slate-800 block line-clamp-1">{submittedReport.title}</span>
                <span className="text-[11px] text-emerald-600 font-semibold">✓ Photo attached &amp; active in directory</span>
              </div>
            </div>
          )}

          <div className="p-4 bg-amber-50/80 rounded-xl border border-amber-200 text-xs text-amber-900 text-left flex items-start gap-3">
            <Award className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block mb-0.5">{t('verified_return_title', 'LostLink Verified Return')}</span>
              {t('confirmed_by_both', 'Confirmed by both participants.')}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => navigate('/browse?type=lost')}
              className="flex-1 py-3 px-5 rounded-xl font-bold text-xs sm:text-sm bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors flex items-center justify-center gap-2 min-h-[46px]"
            >
              <Search className="w-4 h-4" />
              <span>{t('search_lost_items', 'BROWSE LOST ITEMS')}</span>
            </button>
            <button
              onClick={() => navigate(`/item/${submittedReportId}`)}
              className="flex-1 py-3 px-5 rounded-xl font-semibold text-xs sm:text-sm bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 transition-colors flex items-center justify-center gap-2 min-h-[46px] cursor-pointer"
            >
              <FileText className="w-4 h-4 text-slate-500" />
              <span>{t('view_details', 'VIEW MY REPORT')}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-8 sm:py-12 px-4 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 font-bold text-xs uppercase tracking-wider rounded-md border border-emerald-200">
          <span className="w-2 h-2 rounded-full bg-emerald-600" />
          <span>{t('report_found', 'Found Belonging Report')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {t('report_found_title', 'Report something you found')}
        </h1>
        <p className="text-sm text-slate-600">
          {t('report_found_subtitle', 'Help an item find its rightful owner by recording the discovery.')}
        </p>
      </div>

      {/* Validation Error Banner */}
      {formError && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 text-xs font-semibold text-rose-800 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-rose-600" />
          <span>{formError}</span>
        </div>
      )}

      {/* Sensitive Info Protection Callout */}
      <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 flex items-start gap-3 text-xs text-rose-900">
        <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold text-sm block">Please protect sensitive information</span>
          <p className="leading-relaxed">
            Do not publicly post full ID numbers, passport numbers, bank-card information, passwords, OTPs, or private addresses. Withhold at least one identifying trait for verification in private chat.
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
        {/* Category & Title */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              {t('category', 'Category')} <span className="text-emerald-600">*</span>
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm bg-white"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {getCategoryLabel(cat)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              {t('item_title', 'General Item Title')} <span className="text-emerald-600">*</span>
            </label>
            <input
              type="text"
              required
              placeholder={t('item_title_placeholder_found', 'e.g. Navy Blue Canvas Backpack')}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm"
            />
          </div>
        </div>

        {/* General Description */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            {t('item_description', 'General Description')} <span className="text-emerald-600">*</span>
          </label>
          <textarea
            required
            rows={3}
            placeholder={t('item_desc_placeholder_found', 'Describe outer appearance, color, and general condition. Remember to withhold specific cardholder names or index numbers.')}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm leading-relaxed"
          />
        </div>

        {/* Location & District */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              {t('general_location', 'General Location Where Found')} <span className="text-emerald-600">*</span>
            </label>
            <input
              type="text"
              required
              placeholder={t('general_location_placeholder', 'e.g. Pettah Central Bus Stand, Colombo')}
              value={generalLocation}
              onChange={(e) => setGeneralLocation(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              {t('district', 'District')}
            </label>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm bg-white"
            >
              {SRI_LANKA_DISTRICTS.map((dist) => (
                <option key={dist} value={dist}>
                  {dist}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Date & Time Found */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              {t('date_found', 'Date Found')}
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              {t('approx_time', 'Approximate Time')}
            </label>
            <input
              type="text"
              placeholder={t('approx_time_placeholder', 'e.g. 11:15 AM (Morning)')}
              value={approxTime}
              onChange={(e) => setApproxTime(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm"
            />
          </div>
        </div>

        {/* Photo Upload with Instant Local Preview */}
        <ImageUploadPreview
          value={imageUrl}
          onChange={setImageUrl}
          label={t('reference_photo', 'Item Photo (Optional)')}
        />

        {/* Additional Identifying Info */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            {t('private_verification_clue', 'Verification Detail Kept In Mind')} <span className="text-slate-400 font-normal lowercase">(for verification)</span>
          </label>
          <input
            type="text"
            placeholder={t('private_clue_desc', "e.g. 'Has an engineering lecture notebook with specific initials inside' (kept private)")}
            value={additionalDetails}
            onChange={(e) => setAdditionalDetails(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm"
          />
        </div>

        {/* Preferred Contact Method */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            {t('preferred_contact', 'Preferred Contact Method')}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {(['In-App Secure Connect', 'Phone (Masked)', 'Email (Masked)'] as const).map((method) => (
              <button
                type="button"
                key={method}
                onClick={() => setContactMethod(method)}
                className={`py-2 px-3 text-xs font-medium rounded-lg border text-left transition-colors min-h-[40px] ${
                  contactMethod === method
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-semibold'
                    : 'border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                {method}
              </button>
            ))}
          </div>
        </div>

        {/* Recognition callout */}
        <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-xs text-emerald-900 flex items-start gap-2.5">
          <Award className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
          <span>
            <strong>Community Finder Recognition:</strong> Once the person who lost it confirms receipt, your contribution is honored through a digital LostLink Verified Return certificate.
          </span>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-xl font-bold text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-colors flex items-center justify-center gap-2 min-h-[48px] cursor-pointer"
          >
            <span>{t('submit_report', 'SUBMIT FOUND REPORT')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};
