import '../../packages/etytomic-shared/mentorDashboard.css';
import { createMentorDashboard } from '../../packages/etytomic-shared/mentorDashboard.js';
import { createAccountSafety } from '../../packages/etytomic-shared/accountSafety.js';
import { mentorEmail, mentorReport, configureMentorGuidance } from './mentorship.js';
export function createWebsiteFeatures(React, guidanceProvider) {
  configureMentorGuidance(guidanceProvider);
  const e = React.createElement;
  const AccountSafety = createAccountSafety(React);
  const MentorDashboard = createMentorDashboard(React);
  const button = (label, onClick, disabled = false) => e('button', {
    type: 'button',
    className: 'gold-button web-feature-button',
    onClick,
    disabled
  }, label);
  function SaveInvitation({
    user,
    completed,
    status,
    onAuth,
    onSave,
    onContinue,
    onClear
  }) {
    return e('section', {
      className: 'page-shell web-feature'
    }, e('div', {
      className: 'glass-panel rounded-md p-6 sm:p-8'
    }, e('h2', null, status === 'saved' ? 'Your results are saved.' : 'Keep your results. Continue your journey.'), e('p', null, user ? 'Save this assessment to your Etytomic account to return to it later.' : 'Your results are ready. Create a free account or log in when you want to save this assessment and track your growth.'), completed && status !== 'saved' && (user ? button(status === 'saving' ? 'Saving…' : 'Save results to my account', onSave, status === 'saving') : button('Create account or log in to save', onAuth)), button('Continue without saving', onContinue), button('Clear this device’s assessment', onClear), e('p', {
      className: 'web-feature-fine'
    }, 'Unsaved answers and scores stay in this browser for up to 30 days. Saving sends a score snapshot, not individual answers. On a shared device, clear your assessment when finished.')));
  }
  function MentorshipLink({
    onOpen
  }) {
    return e('div', {
      className: 'mentor-plan-tool'
    }, e('span', {
      className: 'mentor-tool-label'
    }, 'MENTORSHIP · INCLUDED IN PREMIUM'), e('h3', null, 'Grow with someone you trust.'), e('p', null, 'Share selected assessments, agree on a growth plan and follow through together with reflections and encouragement.'), e('button', {
      type: 'button',
      className: 'mentor-inline-button',
      onClick: onOpen
    }, 'Mentorship settings', e('span', {
      'aria-hidden': true
    }, ' →')));
  }
  function MentorSettings({
    user,
    premium,
    rows,
    onAuth,
    onAssess,
    client,
    deviceAnswers,
    deviceResultId,
    dashboardRows
  }) {
    const [id, setId] = React.useState(''),
      [email, setEmail] = React.useState(''),
      [consent, setConsent] = React.useState(false),
      [notice, setNotice] = React.useState('');
    const row = rows.find(item => item.id === id) || rows[0];
    let report = '';
    try {
      if (row) report = mentorReport(row);
    } catch {}
    function submit(event) {
      event.preventDefault();
      try {
        window.location.href = mentorEmail({
          email,
          row,
          premium: premium && Boolean(user),
          consent
        });
        setNotice('Review and send the draft in your email app. Etytomic cannot confirm delivery.');
      } catch (error) {
        setNotice(error.message);
      }
    }
    return e('main', {
      className: 'page-shell web-feature'
    }, e('p',{className:'eyebrow'},'Etytomic Premium'), e('h1',null,'Grow with a mentor.'), e('p',null,'Invite someone you trust into your alignment journey.'), e(MentorDashboard, {
      client,
      user,
      premium,
      rows: dashboardRows || rows,
      deviceAnswers,
      deviceResultId,
      onAuth,
      report: mentorReport,
      enabled: import.meta.env.VITE_MENTOR_DASHBOARD_ENABLED === 'true',
      growthPlansEnabled: import.meta.env.VITE_MENTOR_GROWTH_PLANS_ENABLED === 'true'
    }), e('details', {
      className: 'glass-panel rounded-md p-6 sm:p-8 mentor-email-option'
    }, e('summary',null,'Send a one-time email report'), e('p', null, 'Choose an assessment and a mentor’s email. Review exactly what you share before opening your email draft.'), !premium && e('p', {
      role: 'status'
    }, 'Sending requires an active Premium account. You can preview the report here.'), !user && button('Log in to Premium', onAuth), row ? e('form', {
      onSubmit: submit
    }, e('label', null, 'Assessment', e('select', {
      value: row.id,
      onChange: event => {
        setId(event.target.value);
        setConsent(false);
      }
    }, rows.map(item => e('option', {
      value: item.id,
      key: item.id
    }, new Date(item.created_at || item.dateCompleted).toLocaleDateString())))), e('label', null, 'Mentor’s email', e('input', {
      type: 'email',
      required: true,
      maxLength: 254,
      autoComplete: 'off',
      value: email,
      onChange: event => {
        setEmail(event.target.value);
        setConsent(false);
      }
    })), e('details', {
      open: true
    }, e('summary', null, 'Review what you’ll share'), e('pre', {
      className: 'mentor-report'
    }, report || 'This assessment cannot be shared. Choose another assessment.')), e('label', {
      className: 'mentor-consent'
    }, e('input', {
      type: 'checkbox',
      checked: consent,
      onChange: event => setConsent(event.target.checked)
    }), 'I want to share this report, including scores, category details, and growth guidance, with the email address above.'), e('button', {
      type: 'submit',
      className: 'gold-button web-feature-button',
      disabled: !premium || !user || !consent || !report
    }, 'Open email draft')) : e('div', null, e('p', null, 'Complete an assessment to prepare your mentor report.'), button('Take an assessment', onAssess)), notice && e('p', {
      role: 'status'
    }, notice), e('p', {
      className: 'web-feature-fine'
    }, 'The selected report includes scores, available category breakdowns, interpretation, and growth guidance. Individual answers, journals, and account details stay private. Nothing sends automatically. Email copies can be retained or forwarded and cannot be revoked. Future assessments are not shared automatically. Email snapshots and linked dashboard sharing are separate choices. The sample dashboard always uses fictional data. Saved plans require an accepted connection and agreement from both people.')));
  }
  return {
    SaveInvitation,
    MentorshipLink,
    MentorSettings,
    AccountSafety
  };
}
