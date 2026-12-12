const NUMERO = "573218738923"
const MENSAJE = "Hola, quisiera información sobre La Miranda Picnic."

export default function WhatsAppButton() {
  const href = `https://wa.me/${NUMERO}?text=${encodeURIComponent(MENSAJE)}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110 hover:shadow-xl"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-8 w-8"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.004 3C9.375 3 4 8.373 4 15c0 2.385.697 4.607 1.894 6.48L4 29l7.719-1.857A11.94 11.94 0 0 0 16.004 28C22.63 28 28 22.627 28 16S22.63 3 16.004 3zm0 21.8a9.77 9.77 0 0 1-4.98-1.363l-.357-.213-4.58 1.101 1.13-4.46-.233-.367A9.74 9.74 0 0 1 6.2 15c0-5.413 4.39-9.8 9.804-9.8 5.412 0 9.796 4.387 9.796 9.8s-4.384 9.8-9.796 9.8zm5.37-7.34c-.294-.147-1.743-.86-2.013-.958-.27-.098-.466-.147-.663.148-.196.294-.76.957-.932 1.154-.172.196-.343.22-.637.073-.294-.147-1.243-.458-2.368-1.46-.875-.78-1.466-1.744-1.638-2.038-.172-.294-.018-.453.13-.6.132-.132.294-.343.44-.515.148-.172.197-.294.295-.49.098-.197.05-.368-.025-.515-.073-.147-.662-1.597-.907-2.186-.239-.574-.482-.496-.663-.505l-.565-.01a1.085 1.085 0 0 0-.785.368c-.27.294-1.03 1.007-1.03 2.456s1.055 2.85 1.202 3.046c.147.196 2.077 3.172 5.032 4.45.703.303 1.252.485 1.68.62.706.225 1.348.193 1.856.117.566-.085 1.743-.713 1.989-1.4.245-.688.245-1.277.171-1.4-.073-.122-.27-.196-.564-.343z" />
      </svg>
    </a>
  )
}