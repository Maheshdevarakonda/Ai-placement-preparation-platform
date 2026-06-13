const pdfParse = require('pdf-parse');
const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, HeadingLevel } = require('docx');
const Resume = require('../models/Resume');
const User = require('../models/User');
const { analyzeResume } = require('../services/aiService');
const { asyncHandler } = require('../middleware/validate');

const buildResumeText = (resume) => {
  const parts = [];
  if (resume.personalInfo) {
    const p = resume.personalInfo;
    parts.push(`${p.fullName || ''}\n${p.email || ''} | ${p.phone || ''}\n${p.summary || ''}`);
  }
  resume.experience?.forEach((e) => parts.push(`${e.role} at ${e.company}\n${e.description}`));
  resume.education?.forEach((e) => parts.push(`${e.degree} - ${e.institution}`));
  resume.skills?.forEach((s) => parts.push(s.name));
  resume.projects?.forEach((p) => parts.push(`${p.name}: ${p.description}`));
  return parts.join('\n\n');
};

exports.getResumes = asyncHandler(async (req, res) => {
  const resumes = await Resume.find({ user: req.user._id }).sort('-updatedAt');
  res.json({ success: true, resumes });
});

exports.getResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id });
  if (!resume) return res.status(404).json({ success: false, message: 'Resume not found' });
  res.json({ success: true, resume });
});

exports.createResume = asyncHandler(async (req, res) => {
  const resume = await Resume.create({ ...req.body, user: req.user._id });
  res.status(201).json({ success: true, resume });
});

exports.updateResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true, runValidators: true }
  );
  if (!resume) return res.status(404).json({ success: false, message: 'Resume not found' });
  res.json({ success: true, resume });
});

exports.deleteResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!resume) return res.status(404).json({ success: false, message: 'Resume not found' });
  res.json({ success: true, message: 'Resume deleted' });
});

exports.uploadAndAnalyze = asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });

  let extractedText = '';
  if (req.file.mimetype === 'application/pdf') {
    const dataBuffer = fs.readFileSync(req.file.path);
    const pdfData = await pdfParse(dataBuffer);
    extractedText = pdfData.text;
  } else {
    extractedText = req.body.text || 'Resume content could not be extracted from this format.';
  }

  const analysis = await analyzeResume(extractedText, req.body.jobDescription);

  const resume = await Resume.create({
    user: req.user._id,
    title: req.file.originalname.replace(/\.[^/.]+$/, ''),
    uploadedFile: { filename: req.file.filename, path: req.file.path, mimetype: req.file.mimetype },
    extractedText,
    analysis: { ...analysis, analyzedAt: new Date() },
  });

  await User.findByIdAndUpdate(req.user._id, {
    'stats.atsScore': analysis.atsScore,
    'stats.resumeStrength': analysis.atsScore,
  });

  await req.user.addXP(50);

  res.status(201).json({ success: true, resume });
});

exports.analyzeExisting = asyncHandler(async (req, res) => {
  const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id });
  if (!resume) return res.status(404).json({ success: false, message: 'Resume not found' });

  const text = resume.extractedText || buildResumeText(resume);
  const analysis = await analyzeResume(text, req.body.jobDescription);

  resume.analysis = { ...analysis, analyzedAt: new Date() };
  resume.extractedText = text;
  await resume.save();

  await User.findByIdAndUpdate(req.user._id, {
    'stats.atsScore': analysis.atsScore,
    'stats.resumeStrength': analysis.atsScore,
  });

  await req.user.addXP(30);
  res.json({ success: true, resume });
});

exports.downloadPDF = asyncHandler(async (req, res) => {
  const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id });
  if (!resume) return res.status(404).json({ success: false, message: 'Resume not found' });

  const text = buildResumeText(resume);
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${resume.title}.pdf"`);
  res.send(Buffer.from(text));
});

exports.downloadDOCX = asyncHandler(async (req, res) => {
  const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id });
  if (!resume) return res.status(404).json({ success: false, message: 'Resume not found' });

  const children = [];
  if (resume.personalInfo?.fullName) {
    children.push(new Paragraph({ text: resume.personalInfo.fullName, heading: HeadingLevel.HEADING_1 }));
  }
  if (resume.personalInfo?.summary) {
    children.push(new Paragraph({ children: [new TextRun(resume.personalInfo.summary)] }));
  }
  resume.experience?.forEach((exp) => {
    children.push(new Paragraph({ text: `${exp.role} - ${exp.company}`, heading: HeadingLevel.HEADING_2 }));
    children.push(new Paragraph({ children: [new TextRun(exp.description || '')] }));
  });
  resume.education?.forEach((edu) => {
    children.push(new Paragraph({ text: `${edu.degree} - ${edu.institution}`, heading: HeadingLevel.HEADING_2 }));
  });
  resume.skills?.forEach((skill) => {
    children.push(new Paragraph({ children: [new TextRun(`${skill.name} (${skill.level || 'Intermediate'})`)] }));
  });

  const doc = new Document({ sections: [{ children }] });
  const buffer = await Packer.toBuffer(doc);
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
  res.setHeader('Content-Disposition', `attachment; filename="${resume.title}.docx"`);
  res.send(buffer);
});

module.exports = exports;
