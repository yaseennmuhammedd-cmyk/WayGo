import {
  MapPin,
  CalendarDays,
  Check,
  X,
  Clock,
  ArrowRight,
  Users,
} from "lucide-react";

function InvitationCard({ invitation, onAccept, onDecline }) {
  const trip = invitation.trip;

  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

      <div className="relative h-48 overflow-hidden">
        <img
          src={trip.image}
          alt={trip.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-white/90 px-3 py-1.5 text-xs font-bold text-amber-600 backdrop-blur-md">
          <Clock size={13} />
          Pending
        </span>

        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-xl font-extrabold text-white">
            {trip.name}
          </h3>

          <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-white/90">
            <MapPin size={14} />
            {trip.destination}
          </p>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <img
            src={invitation.from.avatar}
            alt={invitation.from.name}
            className="h-11 w-11 rounded-full border-2 border-sky-100 object-cover"
          />

          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-400">
              INVITED BY
            </p>

            <p className="truncate text-sm font-bold text-slate-900">
              {invitation.from.name}
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <CalendarDays size={17} className="text-[#38BDF8]" />
            <span>
              {trip.startDate} – {trip.endDate}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Users size={17} className="text-[#38BDF8]" />
            <span>
              {trip.members}/{trip.maxMembers} Members
            </span>
          </div>
        </div>

        {invitation.message && (
          <div className="mt-4 rounded-xl bg-sky-50/80 p-3">
            <p className="text-xs font-semibold text-sky-700">
              Personal Message
            </p>

            <p className="mt-1 text-sm leading-6 text-slate-600">
              "{invitation.message}"
            </p>
          </div>
        )}

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            onClick={() => onAccept(invitation.id)}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#38BDF8] px-3 py-3 text-sm font-bold text-[#030712] transition hover:bg-sky-300"
          >
            <Check size={17} />
            Accept
            <ArrowRight size={15} />
          </button>

          <button
            onClick={() => onDecline(invitation.id)}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-3 text-sm font-semibold text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500"
          >
            <X size={17} />
            Decline
          </button>
        </div>
      </div>
    </article>
  );
}

export default InvitationCard;