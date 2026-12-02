import { Ornament } from './Ornament'

export function TwoLineHeading({ script, bold, tone = 'light', showOrnament = true, level = 2 }) {
  const Tag = `h${level}`
  return (
    <div className="text-center">
      <p className="font-script text-[clamp(38px,4vw,58px)] font-normal italic leading-[1.05] tracking-[0.01em] text-tan">{script}</p>
      <Tag className={`mt-[-10px] font-body text-[clamp(30px,3vw,46px)] font-bold uppercase leading-[1.1] tracking-[0.14em] ${tone === 'dark' ? 'text-white' : 'text-[#333]'}`}>{bold}</Tag>
      {showOrnament && (
        <div className={`mt-[14px] flex justify-center ${tone === 'dark' ? 'text-white' : 'text-[#3c312e]'}`}>
          <Ornament />
        </div>
      )}
    </div>
  )
}
