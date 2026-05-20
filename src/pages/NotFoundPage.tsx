import { Link } from 'react-router-dom';
import { ArabicButton } from '../components/ArabicButton';
import { EmptyState } from '../components/EmptyState';
import { PageShell } from '../components/PageShell';

export function NotFoundPage() {
  return (
    <PageShell>
      <EmptyState
        title="الصفحة غير موجودة"
        description="الرابط اللي فتحته غير صحيح. ارجع للرئيسية أو سوّي طلعة جديدة."
        action={
          <Link to="/">
            <ArabicButton>الرجوع للرئيسية</ArabicButton>
          </Link>
        }
      />
    </PageShell>
  );
}
