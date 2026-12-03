import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Category } from '../types';
import { ShieldCheck, Info, CheckCircle2, ArrowRight, Upload, Search, FileText } from 'lucide-react';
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

export const ReportLostPage: React.FC = () => {
  const { addLostReport, navigate, t } = useApp();

  const [category, setCategory] = useState<Category>('Wallet');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [generalLocation, setGeneralLocation] = useState('');
  const [district, setDistrict] = useState('Colombo');
  const [date, setDate] = useState('2026-09-27');
  const [approxTime, setApproxTime] = useState('05:30 PM');
  const [additionalDetails, setAdditionalDetails] = useState('');
  const [contactMethod, setContactMethod] = useState<'In-App Secure Connect' | 'Phone (Masked)' | 'Email (Masked)'>('In-App Secure Connect');
  const [imageUrl, setImageUrl] = useState<string>('/src/assets/images/item_black_wallet_1790927504089.jpg');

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

    const res = addLostReport({
      category,
      title: title.trim(),
      description: description.trim(),
      generalLocation: generalLocation.trim(),
      district,
      date,
      approxTime,
      additionalDetails: additionalDetails.trim(),
      contactMethod,
      imageUrl: imageUrl || '/src/assets/images/item_black_wallet_1790927504089.jpg',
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
          <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto border-2 border-rose-200">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
              {t('report_ref', 'Report Ref:')} #{submittedReportId}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {t('lost_report_active', 'Your lost report is active')}
            </h1>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              {t('lost_report_active_desc', 'Your report can now appear in LostLink search results. Anyone browsing or reporting a matching found item will be able to initiate a connection.')}
            </p>
          </div>

          {submittedReport?.imageUrl && (
            <div className="flex items-center justify-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl max-w-sm mx-auto">
              <img
                src={submittedReport.imageUrl}
                alt="Reported item"
                className="w-14 h-14 rounded-lg object-cover border border-slate-300 shadow-2xs"
              />
              <div className="text-left text-xs">
                <span className="font-bold text-slate-800 block line-clamp-1">{submittedReport.title}</span>
                <span className="text-[11px] text-emerald-600 font-semibold">✓ Photo attached &amp; active in directory</span>
              </div>
            </div>
          )}

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 text-left space-y-1">
            <div className="font-semibold text-slate-900">What happens next:</div>
            <ul className="list-disc list-inside space-y-0.5 text-slate-600">
              <li>Check your <strong>{t('my_reports', 'My Reports')}</strong> dashboard anytime for match notifications.</li>
              <li>You can search reported found items below to see existing matches.</li>
              <li>When connecting with a finder, do not reveal your private verification detail immediately.</li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => navigate('/browse?type=found')}
              className="flex-1 py-3 px-5 rounded-xl font-bold text-xs sm:text-sm bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors flex items-center justify-center gap-2 min-h-[46px]"
            >
              <Search className="w-4 h-4" />
              <span>{t('search_found_items', 'SEARCH FOUND ITEMS')}</span>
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
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-rose-50 text-rose-700 font-bold text-xs uppercase tracking-wider rounded-md border border-rose-200">
          <span className="w-2 h-2 rounded-full bg-rose-600" />
          <span>{t('report_lost', 'Lost Belonging Report')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {t('report_lost_title', 'Report something you lost')}
        </h1>
        <p className="text-sm text-slate-600">
          {t('report_lost_subtitle', 'Provide general details to help someone who found it discover your report.')}
        </p>
      </div>

      {/* Validation Error Banner */}
      {formError && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 text-xs font-semibold text-rose-800 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-rose-600" />
          <span>{formError}</span>
        </div>
      )}

      {/* Privacy Tip Callout */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3 text-xs text-amber-900">
        <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">Tip: </span>
          Keep at least one identifying detail private so you can use it to verify a potential match later (e.g. an engraving, inner pocket tag, or wallpaper).
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
        {/* Category & Title */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              {t('category', 'Category')} <span className="text-rose-600">*</span>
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
              {t('item_title', 'Item Title / Summary')} <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              required
              placeholder={t('item_title_placeholder_lost', 'e.g. Black Leather Bi-Fold Wallet')}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            {t('item_description', 'Item Description')} <span className="text-rose-600">*</span>
          </label>
          <textarea
            required
            rows={3}
            placeholder={t('item_desc_placeholder_lost', 'Describe visible color, material, brand, and where it may have slipped out. Avoid sensitive ID numbers or banking data.')}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm leading-relaxed"
          />
        </div>

        {/* Location & District */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              {t('general_location', 'General Location / Landmark')} <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              required
              placeholder={t('general_location_placeholder', 'e.g. Colombo Fort Railway Station Ticketing Hall')}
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

        {/* Date & Time */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              {t('date_lost', 'Date Lost')}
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
              placeholder={t('approx_time_placeholder', 'e.g. Around 05:30 PM (Evening Commute)')}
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
          label={t('reference_photo', 'Reference Photo (Optional)')}
        />

        {/* Additional Private Identifying Details */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            {t('private_verification_clue', 'Private Verification Clue')} <span className="text-slate-400 font-normal lowercase">(optional)</span>
          </label>
          <input
            type="text"
            placeholder={t('private_clue_desc', 'e.g. Mention a concealed scratch, key count, or sticker you will ask the finder to verify')}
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
                    ? 'border-blue-600 bg-blue-50 text-blue-800 font-semibold'
                    : 'border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                {method}
              </button>
            ))}
          </div>
        </div>

        {/* Privacy Assurance Box */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <span>
            <strong>Privacy Policy:</strong> LostLink does NOT collect NIC numbers, passport numbers, bank credentials, exact home addresses, or police case IDs.
          </span>
        </div>

        {/* Submit */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-xl font-bold text-sm bg-rose-600 hover:bg-rose-700 text-white shadow-sm transition-colors flex items-center justify-center gap-2 min-h-[48px] cursor-pointer"
          >
            <span>{t('submit_report', 'SUBMIT LOST REPORT')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};
